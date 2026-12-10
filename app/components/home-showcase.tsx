"use client";

import Link from "next/link";
import { useState } from "react";

import { CategoryFilter } from "@/components/category-filter";
import {
  galleryCategories,
  galleryItems,
  homeShowcaseItems,
  type GalleryFilter,
} from "@/components/gallery-grid/gallery-items";
import { GalleryPreview } from "@/components/gallery-grid/gallery-preview";

const SHOWCASE_PHOTO_COUNT = 8;
const showcaseCategories = galleryCategories.filter(({ id }) => id !== "inne");

export const HomeShowcase = () => {
  const [activeCategory, setActiveCategory] =
    useState<GalleryFilter>("all");
  const photos =
    activeCategory === "all"
      ? homeShowcaseItems
      : galleryItems
          .filter(({ category }) => category === activeCategory)
          .slice(0, SHOWCASE_PHOTO_COUNT);

  return (
    <>
      <CategoryFilter
        activeCategory={activeCategory}
        categories={showcaseCategories}
        label="Kategorie galerii"
        onChange={setActiveCategory}
      />
      <GalleryPreview key={activeCategory} photos={photos} variant="bleed" />
      <Link
        className="text-link"
        href={
          activeCategory === "all"
            ? "/galeria"
            : `/galeria?category=${activeCategory}`
        }
      >
        Zobacz więcej
      </Link>
    </>
  );
};
