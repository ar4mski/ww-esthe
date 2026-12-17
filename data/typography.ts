// Polish typesetting: a one-letter word (a, i, o, u, w, z) must not end a line,
// so the space after it becomes a non-breaking one.
const singleLetterWord = /(^|\s)([aiouwz])\s+/gi;

export const nbsp = (text: string) =>
  text.replace(singleLetterWord, "$1$2\u00A0");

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
