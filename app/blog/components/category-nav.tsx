import Link from "next/link";

import { getBlogCategoryPath, type BlogCategory } from "@/data/blog";

import { CategoryNavList } from "./category-nav-list";
import styles from "./category-nav.module.css";

type CategoryNavProps = {
  categories: readonly BlogCategory[];
  activeCategory?: BlogCategory;
};

export const CategoryNav = ({
  categories,
  activeCategory,
}: CategoryNavProps) => (
  <nav className={styles.nav} aria-label="Kategorie bloga">
    <CategoryNavList>
      <li>
        <Link
          className={styles.link}
          href="/blog"
          aria-current={activeCategory ? undefined : "page"}
        >
          Wszystkie
        </Link>
      </li>
      {categories.map((category) => (
        <li key={category.slug}>
          <Link
            className={styles.link}
            href={getBlogCategoryPath(category)}
            aria-current={
              category.slug === activeCategory?.slug ? "page" : undefined
            }
          >
            {category.label}
          </Link>
        </li>
      ))}
    </CategoryNavList>
  </nav>
);
