// Fills content/blog/ with posts from the private ww-esthe-content repository.
// Source: a local clone (CONTENT_LOCAL_DIR, default ../ww-esthe-content) if it exists,
// otherwise the GitHub contents API with a read-only CONTENT_TOKEN.
import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const OUTPUT_DIRECTORY = path.join(process.cwd(), "content", "blog");
const CONTENT_SUBDIRECTORY = "blog";

const localDirectory = path.resolve(
  process.env.CONTENT_LOCAL_DIR ?? path.join("..", "ww-esthe-content"),
);
const repo = process.env.CONTENT_REPO ?? "ar4mski/ww-esthe-content";
const ref = process.env.CONTENT_REF ?? "master";
const token = process.env.CONTENT_TOKEN;
const isCI = Boolean(process.env.CI) && process.env.CI !== "false";

const isPostFile = (name) => name.endsWith(".mdx") && path.basename(name) === name;

const readLocalPosts = async () => {
  const directory = path.join(localDirectory, CONTENT_SUBDIRECTORY);
  const files = (await readdir(directory)).filter(isPostFile);

  return Promise.all(
    files.map(async (name) => ({
      name,
      source: await readFile(path.join(directory, name), "utf8"),
    })),
  );
};

const API_HINTS = {
  401: "CONTENT_TOKEN is invalid or expired.",
  403: "CONTENT_TOKEN lacks access or the API rate limit was hit.",
  404: `check CONTENT_REPO (${repo}), CONTENT_REF (${ref}) and that CONTENT_TOKEN can read that repository.`,
};

const fetchFromGitHub = async (contentPath, accept) => {
  const url = `https://api.github.com/repos/${repo}/contents/${contentPath}?ref=${encodeURIComponent(ref)}`;
  const response = await fetch(url, {
    headers: {
      Accept: accept,
      Authorization: `Bearer ${token}`,
      "User-Agent": "ww-esthe-build",
      "X-GitHub-Api-Version": "2022-11-28",
    },
  });

  if (!response.ok) {
    const hint = API_HINTS[response.status] ?? "";
    throw new Error(`GitHub API returned ${response.status} for ${contentPath}. ${hint}`);
  }

  return response;
};

const readRemotePosts = async () => {
  const listing = await (
    await fetchFromGitHub(CONTENT_SUBDIRECTORY, "application/vnd.github+json")
  ).json();
  const files = listing
    .filter(({ type, name }) => type === "file" && isPostFile(name))
    .map(({ name }) => name);

  return Promise.all(
    files.map(async (name) => ({
      name,
      source: await (
        await fetchFromGitHub(
          `${CONTENT_SUBDIRECTORY}/${encodeURIComponent(name)}`,
          "application/vnd.github.raw+json",
        )
      ).text(),
    })),
  );
};

// Everything is fetched before the old files are removed, so a failed fetch keeps the previous posts.
const replacePosts = async (posts) => {
  await rm(OUTPUT_DIRECTORY, { recursive: true, force: true });
  await mkdir(OUTPUT_DIRECTORY, { recursive: true });
  await Promise.all(
    posts.map(({ name, source }) => writeFile(path.join(OUTPUT_DIRECTORY, name), source)),
  );
};

const main = async () => {
  if (existsSync(localDirectory)) {
    const posts = await readLocalPosts();
    await replacePosts(posts);
    console.log(`Blog content: ${posts.length} posts copied from ${localDirectory}`);
    return;
  }

  if (token) {
    const posts = await readRemotePosts();
    await replacePosts(posts);
    console.log(`Blog content: ${posts.length} posts downloaded from ${repo}@${ref}`);
    return;
  }

  const message = `Blog content: no source. Clone ${repo} to ${localDirectory} or set CONTENT_TOKEN.`;

  if (isCI) {
    throw new Error(message);
  }

  // Locally the site still runs, with whatever posts are already in content/blog.
  await mkdir(OUTPUT_DIRECTORY, { recursive: true });
  console.warn(`Warning: ${message} Keeping the existing content/blog.`);
};

try {
  await main();
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
