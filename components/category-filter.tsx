"use client";

import styles from "./category-filter.module.css";

type FilterCategory<T extends string> = {
  id: T;
  label: string;
};

type CategoryFilterProps<T extends string> = {
  activeCategory: T;
  categories: readonly FilterCategory<T>[];
  label: string;
  onChange: (category: T) => void;
};

export function CategoryFilter<T extends string>({
  activeCategory,
  categories,
  label,
  onChange,
}: CategoryFilterProps<T>) {
  return (
    <div className={styles.filters} role="group" aria-label={label}>
      {categories.map((category) => (
        <button
          className={`${styles.filter} interactive-underline`}
          type="button"
          aria-pressed={category.id === activeCategory}
          key={category.id}
          onClick={() => onChange(category.id)}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
}
