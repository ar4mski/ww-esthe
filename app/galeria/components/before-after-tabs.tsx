"use client";

import { ArrowRight } from "lucide-react";
import { useRef, type KeyboardEvent } from "react";

import type { BeforeAfterCategory } from "@/data/before-after";

import styles from "./before-after.module.css";

type BeforeAfterTabsProps = {
  activeSlug: string;
  categories: BeforeAfterCategory[];
  panelId: string;
  onChange: (slug: string) => void;
};

export const getBeforeAfterTabId = (slug: string) => `before-after-tab-${slug}`;

export const BeforeAfterTabs = ({
  activeSlug,
  categories,
  panelId,
  onChange,
}: BeforeAfterTabsProps) => {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const lastIndex = categories.length - 1;
    const nextIndexByKey: Partial<Record<string, number>> = {
      ArrowRight: index === lastIndex ? 0 : index + 1,
      ArrowDown: index === lastIndex ? 0 : index + 1,
      ArrowLeft: index === 0 ? lastIndex : index - 1,
      ArrowUp: index === 0 ? lastIndex : index - 1,
      Home: 0,
      End: lastIndex,
    };
    const nextIndex = nextIndexByKey[event.key];
    if (nextIndex === undefined) {
      return;
    }

    event.preventDefault();
    tabRefs.current[nextIndex]?.focus();
    onChange(categories[nextIndex].slug);
  };

  return (
    <div
      className={styles.tabs}
      role="tablist"
      aria-label="Kategorie efektów przed i po"
    >
      {categories.map(({ label, slug }, index) => {
        const isActive = slug === activeSlug;

        return (
          <button
            className={`${styles.tab} interactive-underline`}
            id={getBeforeAfterTabId(slug)}
            key={slug}
            ref={(tab) => {
              tabRefs.current[index] = tab;
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls={panelId}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(slug)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {label}
            {isActive ? (
              <ArrowRight className={`icon ${styles.tabIcon}`} aria-hidden />
            ) : null}
          </button>
        );
      })}
    </div>
  );
};
