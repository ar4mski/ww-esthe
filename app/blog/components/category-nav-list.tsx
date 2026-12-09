"use client";

import { useRef, type ReactNode } from "react";

import { useFilterRow } from "@/hooks/use-filter-row";

import styles from "./category-nav.module.css";

type CategoryNavListProps = {
  children: ReactNode;
};

export const CategoryNavList = ({ children }: CategoryNavListProps) => {
  const listRef = useRef<HTMLUListElement>(null);
  useFilterRow(listRef);

  return (
    <ul className={`${styles.list} filter-row`} ref={listRef}>
      {children}
    </ul>
  );
};
