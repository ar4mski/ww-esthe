// Fills content/blog/ with the published posts from the private ww-esthe-content repository,
// and public/images/blog/ + public/images/og/blog/ with their images.
// Source: a local clone (CONTENT_LOCAL_DIR, default ../ww-esthe-content) if it exists,
// otherwise the GitHub API with a read-only CONTENT_TOKEN.
import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const POSTS_DIRECTORY = path.join(process.cwd(), "content", "blog");
const IMAGES_DIRECTORY = path.join(process.cwd(), "public", "images", "blog");
const OG_IMAGES_DIRECTORY = path.join(
  process.cwd(),
  "public",
  "images",
  "og",
  "blog",
);
const CONTENT_SUBDIRECTORY = "blog";
// Each post is a folder: blog/<slug>/article.mdx plus its images. og.jpg is the 1200×630
// Open Graph crop; getOgImage looks for it under /images/og/.
const POST_FILE_NAME = "article.mdx";
const OG_IMAGE_NAME = "og.jpg";
const PUBLISHING_TIME_ZONE = "Europe/Warsaw";

const localDirectory = path.resolve(
  process.env.CONTENT_LOCAL_DIR ?? path.join("..", "ww-esthe-content"),
);
const repo = process.env.CONTENT_REPO ?? "ar4mski/ww-esthe-content";
const ref = process.env.CONTENT_REF ?? "master";
const token = process.env.CONTENT_TOKEN;
const isCI = Boolean(process.env.CI) && process.env.CI !== "false";

// Paths below are relative to the blog/ folder: "<slug>/article.mdx" or "<slug>/<image>".
const isPostFile = (file) =>
  file.endsWith(`/${POST_FILE_NAME}`) && file.split("/").length === 2;
const isImageFile = (file) =>
  /^[^/]+\/[^/]+\.(jpe?g|png|webp|avif)$/i.test(file);

const listLocalFiles = async () => {
  const directory = path.join(localDirectory, CONTENT_SUBDIRECTORY);
  const entries = await readdir(directory, {
    recursive: true,
    withFileTypes: true,
  });

  return entries
    .filter((entry) => entry.isFile())
    .map((entry) =>
      path
        .relative(directory, path.join(entry.parentPath, entry.name))
        .split(path.sep)
        .join("/"),
    );
};

const readLocalFile = (file) =>
  readFile(path.join(localDirectory, CONTENT_SUBDIRECTORY, file));

const API_HINTS = {
  401: "CONTENT_TOKEN is invalid or expired.",
  403: "CONTENT_TOKEN lacks access or the API rate limit was hit.",
  404: `check CONTENT_REPO (${repo}), CONTENT_REF (${ref}) and that CONTENT_TOKEN can read that repository.`,
};

const fetchFromGitHub = async (apiPath, accept) => {
  const response = await fetch(
    `https://api.github.com/repos/${repo}/${apiPath}`,
    {
      headers: {
        Accept: accept,
        Authorization: `Bearer ${token}`,
        "User-Agent": "ww-esthe-build",
        "X-GitHub-Api-Version": "2022-11-28",
      },
    },
  );

  if (!response.ok) {
    const hint = API_HINTS[response.status] ?? "";
    throw new Error(
      `GitHub API returned ${response.status} for ${apiPath}. ${hint}`,
    );
  }

  return response;
};

const listRemoteFiles = async () => {
  const { tree, truncated } = await (
    await fetchFromGitHub(
      `git/trees/${encodeURIComponent(ref)}?recursive=1`,
      "application/vnd.github+json",
    )
  ).json();

  if (truncated) {
    throw new Error(
      `GitHub API returned a truncated file list for ${repo}@${ref}.`,
    );
  }

  const prefix = `${CONTENT_SUBDIRECTORY}/`;

  return tree
    .filter(
      ({ type, path: file }) => type === "blob" && file.startsWith(prefix),
    )
    .map(({ path: file }) => file.slice(prefix.length));
};

const readRemoteFile = async (file) => {
  const encodedPath = [CONTENT_SUBDIRECTORY, ...file.split("/")]
    .map(encodeURIComponent)
    .join("/");
  const response = await fetchFromGitHub(
    `contents/${encodedPath}?ref=${encodeURIComponent(ref)}`,
    "application/vnd.github.raw+json",
  );

  return Buffer.from(await response.arrayBuffer());
};

// The same rule as getAllPosts in data/blog.ts: a post is published from its date on (Warsaw time).
// Scheduled posts and their images are not copied, so nothing of them reaches the build before they go live.
const getTodayIsoDate = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: PUBLISHING_TIME_ZONE }).format(
    new Date(),
  );

const readFrontMatterField = (source, field) =>
  source
    .match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1]
    .match(
      new RegExp(`^${field}:\\s*["']?([^"'\\r\\n#]+?)["']?\\s*(?:#.*)?$`, "m"),
    )?.[1];

const loadContent = async ({ listFiles, readContentFile }) => {
  const files = await listFiles();
  const posts = await Promise.all(
    files.filter(isPostFile).map(async (file) => ({
      file,
      slug: file.slice(0, -POST_FILE_NAME.length - 1),
      source: (await readContentFile(file)).toString("utf8"),
    })),
  );
  const imageFiles = files.filter(isImageFile);

  // A missing cover would only show up as a broken image, so it fails here instead.
  const missingCovers = posts
    .map(({ file, source }) => ({
      file,
      cover: readFrontMatterField(source, "coverImage"),
    }))
    .filter(({ cover }) => cover?.startsWith("/images/blog/"))
    .filter(
      ({ cover }) =>
        !imageFiles.includes(cover.replace(/^\/images\/blog\//, "")),
    )
    .map(({ file, cover }) => `${file} (${cover})`);

  if (missingCovers.length > 0) {
    throw new Error(
      `Blog content: coverImage points to a file missing in ${CONTENT_SUBDIRECTORY}/: ${missingCovers.join(", ")}`,
    );
  }

  const today = getTodayIsoDate();
  const publishedPosts = posts.filter(
    ({ source }) => (readFrontMatterField(source, "date") ?? "9999") <= today,
  );
  const publishedSlugs = new Set(publishedPosts.map(({ slug }) => slug));
  const images = await Promise.all(
    imageFiles
      .filter((file) => publishedSlugs.has(file.split("/")[0]))
      .map(async (file) => ({ file, data: await readContentFile(file) })),
  );

  return { posts: publishedPosts, images };
};

const getImageOutputPath = (file) => {
  const [slug, name] = file.split("/");

  return name === OG_IMAGE_NAME
    ? path.join(OG_IMAGES_DIRECTORY, slug, "cover.jpg")
    : path.join(IMAGES_DIRECTORY, slug, name);
};

// Everything is fetched before the old files are removed, so a failed fetch keeps the previous content.
const replaceContent = async ({ posts, images }) => {
  await Promise.all(
    [POSTS_DIRECTORY, IMAGES_DIRECTORY, OG_IMAGES_DIRECTORY].map((directory) =>
      rm(directory, { recursive: true, force: true }),
    ),
  );
  await mkdir(POSTS_DIRECTORY, { recursive: true });
  await Promise.all(
    posts.map(({ slug, source }) =>
      writeFile(path.join(POSTS_DIRECTORY, `${slug}.mdx`), source),
    ),
  );
  await Promise.all(
    images.map(async ({ file, data }) => {
      const outputPath = getImageOutputPath(file);
      await mkdir(path.dirname(outputPath), { recursive: true });
      await writeFile(outputPath, data);
    }),
  );
};

const main = async () => {
  if (existsSync(localDirectory)) {
    const content = await loadContent({
      listFiles: listLocalFiles,
      readContentFile: readLocalFile,
    });
    await replaceContent(content);
    console.log(
      `Blog content: ${content.posts.length} posts and ${content.images.length} images copied from ${localDirectory}`,
    );
    return;
  }

  if (token) {
    const content = await loadContent({
      listFiles: listRemoteFiles,
      readContentFile: readRemoteFile,
    });
    await replaceContent(content);
    console.log(
      `Blog content: ${content.posts.length} posts and ${content.images.length} images downloaded from ${repo}@${ref}`,
    );
    return;
  }

  const message = `Blog content: no source. Clone ${repo} to ${localDirectory} or set CONTENT_TOKEN.`;

  if (isCI) {
    throw new Error(message);
  }

  // Locally the site still runs, with whatever posts are already in content/blog.
  await mkdir(POSTS_DIRECTORY, { recursive: true });
  console.warn(`Warning: ${message} Keeping the existing content/blog.`);
};

try {
  await main();
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
