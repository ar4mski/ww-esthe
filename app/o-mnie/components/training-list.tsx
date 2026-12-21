"use client";

import { useId, useState, type ReactNode } from "react";

import styles from "./training-showcase.module.css";

type TrainingListProps = {
  children: ReactNode;
  hasMore: boolean;
};

// Every item is rendered on the server; the collapsed state only hides them.
export const TrainingList = ({ children, hasMore }: TrainingListProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const listId = useId();

  return (
    <>
      <ul
        className={styles.listItems}
        data-expanded={isExpanded}
        id={listId}
      >
        {children}
      </ul>
      {hasMore && !isExpanded && (
        <button
          aria-controls={listId}
          aria-expanded={isExpanded}
          className={`text-link interactive-underline ${styles.moreButton}`}
          type="button"
          onClick={() => setIsExpanded(true)}
        >
          Zobacz więcej
        </button>
      )}
    </>
  );
};
