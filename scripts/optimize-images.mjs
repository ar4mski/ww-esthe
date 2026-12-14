// Prepares JPEGs in public/images for the web: at most 2400 px, sRGB, no EXIF/XMP
// (GPS, date, device). The originals stay publicly reachable under
// /images/ (Open Graph, JSON-LD), so phone metadata must not ship, and Display P3
// files look washed out wherever the ICC profile is ignored (link previews). Quality 82
// (90 for Open Graph crops, which are already small). Safe to run repeatedly: a file is
// re-encoded only when it needs it, so already optimized images do not lose quality.
//
// Usage: npm run optimize-images [-- <file or directory> ...]   (default: public/images)
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import sharp from "sharp";

const MAX_SIZE = 2400;
const QUALITY = 82;
const OG_QUALITY = 90;
// Sources at or above this estimated quality (phone and editor exports) are re-encoded.
// Our mozjpeg output estimates well below it, so a second run never re-encodes a file.
const REENCODE_FROM_QUALITY = 90;
const STANDARD_LUMA_TABLE_SUM = 3611;

const walk = (path) =>
  statSync(path).isDirectory()
    ? readdirSync(path).flatMap((name) => walk(join(path, name)))
    : /\.jpe?g$/i.test(path)
      ? [path]
      : [];

// Walks JPEG segments up to the image data (SOS).
const segments = (buffer) => {
  const list = [];
  let offset = 2;
  while (buffer[offset] === 0xff && buffer[offset + 1] !== 0xda) {
    const end = offset + 2 + buffer.readUInt16BE(offset + 2);
    list.push({ marker: buffer[offset + 1], start: offset, end });
    offset = end;
  }
  return { list, imageData: offset };
};

// Estimates the IJG quality from the luma quantization table.
const estimateQuality = (buffer) => {
  const table = segments(buffer).list.find(({ marker }) => marker === 0xdb);
  const wide = buffer[table.start + 4] >> 4;
  const values = table.start + 5;
  let sum = 0;
  for (let i = 0; i < 64; i++) sum += wide ? buffer.readUInt16BE(values + i * 2) : buffer[values + i];
  const scale = (sum * 100) / STANDARD_LUMA_TABLE_SUM;
  return Math.round(scale <= 100 ? (200 - scale) / 2 : 5000 / scale);
};

// The profile name is ASCII in v2 profiles and UTF-16BE in v4 ones (the one sharp embeds).
const isSrgb = (icc) => icc.includes("sRGB") || icc.includes("\0s\0R\0G\0B");

// Lossless: drops APP1 (EXIF, XMP) and APP13 (IPTC), keeps the image data untouched.
const stripMetadata = (buffer) => {
  const { list, imageData } = segments(buffer);
  const kept = list.filter(({ marker }) => marker !== 0xe1 && marker !== 0xed);
  return Buffer.concat([
    buffer.subarray(0, 2),
    ...kept.map(({ start, end }) => buffer.subarray(start, end)),
    buffer.subarray(imageData),
  ]);
};

// No .rotate(): photos keep the orientation their pixels are stored in. Sideways photos
// are intentional, and dropping the metadata also drops the EXIF orientation flag.
const encode = (buffer, quality) =>
  sharp(buffer)
    .resize(MAX_SIZE, MAX_SIZE, { fit: "inside", withoutEnlargement: true })
    .toColourspace("srgb")
    .withIccProfile("srgb")
    .jpeg({ quality, mozjpeg: true })
    .toBuffer();

const optimize = async (file, buffer) => {
  const { width, height, icc } = await sharp(buffer).metadata();
  const quality = /[\\/]images[\\/]og[\\/]/.test(file) ? OG_QUALITY : QUALITY;
  const mustEncode =
    Math.max(width, height) > MAX_SIZE ||
    (icc && !isSrgb(icc)) ||
    estimateQuality(buffer) >= REENCODE_FROM_QUALITY;

  return mustEncode
    ? { output: await encode(buffer, quality), action: "re-encoded" }
    : { output: stripMetadata(buffer), action: "metadata removed" };
};

const targets = process.argv.slice(2);
const files = (targets.length ? targets : ["public/images"]).flatMap(walk).sort();
let before = 0;
let after = 0;

for (const file of files) {
  const buffer = readFileSync(file);
  const { output, action } = await optimize(file, buffer);
  if (output.equals(buffer)) continue;
  writeFileSync(file, output);
  before += buffer.length;
  after += output.length;
  console.log(`${action.padEnd(16)} ${(buffer.length / 1024) | 0} → ${(output.length / 1024) | 0} KB  ${relative(process.cwd(), file)}`);
}

console.log(
  before
    ? `Done: ${((before - after) / 1024) | 0} KB saved.`
    : `All ${files.length} images are already optimized.`,
);
