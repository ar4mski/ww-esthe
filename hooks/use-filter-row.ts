import { useEffect, type RefObject } from "react";

type Overflow = "none" | "start" | "end" | "both";

const ACTIVE_ITEM_SELECTOR = '[aria-current="page"], [aria-pressed="true"]';

const getOverflow = (row: HTMLElement): Overflow => {
  const hasStart = row.scrollLeft > 1;
  const hasEnd = row.scrollLeft + row.clientWidth < row.scrollWidth - 1;
  if (hasStart && hasEnd) return "both";
  if (hasStart) return "start";
  return hasEnd ? "end" : "none";
};

// Without scrollIntoView, which can also scroll the page vertically. The row
// is positioned, so offsetLeft is measured from its scroll origin. The extra
// fade width (3rem, as in .filter-row) keeps the item out of the fade; the
// browser clamps it at the ends.
const revealActiveItem = (row: HTMLElement) => {
  const item = row.querySelector<HTMLElement>(ACTIVE_ITEM_SELECTOR);
  if (!item) return;
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  const fade = 3 * rem;
  const start = item.offsetLeft;
  const end = start + item.offsetWidth;
  if (end > row.scrollLeft + row.clientWidth) {
    row.scrollLeft = end + fade - row.clientWidth;
  } else if (start < row.scrollLeft) {
    row.scrollLeft = start - fade;
  }
};

/** Drives `.filter-row`: marks the sides with hidden items for the fade and
    scrolls the active item into view on mount. */
export const useFilterRow = (ref: RefObject<HTMLElement | null>) => {
  useEffect(() => {
    const row = ref.current;
    if (!row) return;

    const update = () => {
      row.dataset.overflow = getOverflow(row);
    };

    revealActiveItem(row);
    update();

    const observer = new ResizeObserver(update);
    observer.observe(row);
    row.addEventListener("scroll", update, { passive: true });

    return () => {
      observer.disconnect();
      row.removeEventListener("scroll", update);
    };
  }, [ref]);
};
