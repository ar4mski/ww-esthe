// Polish typesetting: a one-letter word (a, i, o, u, w, z) must not end a line,
// so the space after it becomes a non-breaking one. The lookbehind does not
// consume the preceding space, so consecutive words ("i w") both match.
const singleLetterWord = /(?<=^|\s)([aiouwz])\s+/gi;

export const nbsp = (text: string) =>
  text.replace(singleLetterWord, "$1\u00A0");

const applyNbsp = (value: unknown): unknown => {
  if (typeof value === "string") {
    return nbsp(value);
  }

  if (Array.isArray(value)) {
    return value.map(applyNbsp);
  }

  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, applyNbsp(item)]),
    );
  }

  return value;
};

// Applies nbsp() to every string in a data collection. Slugs, paths and URLs
// contain no spaces, so they pass through unchanged.
export const withNbsp = <T>(data: T): T =>
  // The result has the same shape as the input; only string contents change.
  applyNbsp(data) as T;

type HastNode = {
  type: string;
  tagName?: string;
  value?: string;
  children?: HastNode[];
};

// Code keeps its spaces exactly as written.
const skippedTags = new Set(["code", "pre"]);

const applyNbspToText = (node: HastNode) => {
  if (node.type === "text" && node.value) {
    node.value = nbsp(node.value);
  }

  if (node.tagName && skippedTags.has(node.tagName)) {
    return;
  }

  node.children?.forEach(applyNbspToText);
};

// Rehype plugin for blog posts: applies nbsp() to the visible text of an article.
export const rehypeNbsp = () => (tree: HastNode) => applyNbspToText(tree);
