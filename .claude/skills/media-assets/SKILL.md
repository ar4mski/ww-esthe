---
name: media-assets
description: Prepare photos and videos for the WW-ESTHE site (image sizes and quality, hero and training video encoding, posters, caching). Use when adding or replacing files in public/images or public/video.
---

# Photos and videos

## Photos

- Run `npm run optimize-images` after adding or replacing anything in `public/images` and read its output. It keeps sources at most 2400 px on the longer side, JPEG quality 82, sRGB, no EXIF/XMP, and keeps pixels in their stored orientation (sideways photos are intentional). The why is in the script's header.
- Next.js serves them as AVIF/WebP. Files in `public/` are replaced under the same name, so `/images/*` and `/video/*` are cached for 1 day with `stale-while-revalidate` (`next.config.ts`), not as immutable. Statically imported images (hero photos) get hashed names instead.
- Blog covers and their Open Graph crops belong in `ww-esthe-content`, not here (see the `add-content` skill).

## Hero video (home page)

- H.264, no audio, CRF 28, `-movflags +faststart`, about 450 KB per file; it loops.
- No `poster` attribute: the optimized image underneath is the poster. Replace `public/images/heroes/home/video-poster.jpg` together with the video (its first frame or a calm still from the same shoot, so the loop has no visible jump).
- After a new file, check `object-position` on `.media` in `app/components/home-hero.module.css` and the text contrast on the lightest frames.

```sh
ffmpeg -i source.mov -an -c:v libx264 -crf 28 -pix_fmt yuv420p -movflags +faststart public/video/hero-home.mp4
```

## Training videos (`/o-mnie`, `TrainingVideo`)

- Cropped in the file to the 4:5 frame they are shown in: 720×900, H.264, no audio, CRF 32, `faststart`, 300–500 KB.
- They need a `poster` (the first frame as JPEG in `public/images/trainings/`), because the video loads only on demand (`preload="none"`).

```sh
# Vertical source (e.g. Instagram 9:16): Y = top edge of the 4:5 frame in source px.
ffmpeg -i source.mp4 -an -vf "crop=iw:iw*5/4:0:Y,scale=720:900" -c:v libx264 -crf 32 -pix_fmt yuv420p -movflags +faststart public/video/<name>.mp4
ffmpeg -i public/video/<name>.mp4 -frames:v 1 -q:v 3 public/images/trainings/<name>.jpg
```

Check the crop and the result visually before committing.
