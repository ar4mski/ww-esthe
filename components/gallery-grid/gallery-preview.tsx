"use client";

import Image from "next/image";
import { useState } from "react";

import type { ShowcasePhoto } from "@/data/treatment-showcase";

import styles from "./gallery-preview.module.css";
import { GalleryViewer } from "./gallery-viewer";

type GalleryPreviewProps = {
  photos: ShowcasePhoto[];
  /** "bleed-until-desktop": edge to edge below 1024px, in the column above. */
  variant?: "default" | "bleed" | "bleed-until-desktop";
};

const defaultSizes = "(min-width: 1024px) 20vw, (min-width: 640px) 25vw, 50vw";

const variants = {
  default: { className: styles.photos, sizes: defaultSizes },
  bleed: {
    className: `${styles.photos} ${styles.photosBleed}`,
    sizes:
      "(min-width: 1024px) min(12.5vw, 240px), (min-width: 640px) 25vw, 50vw",
  },
  "bleed-until-desktop": {
    className: `${styles.photos} ${styles.photosBleedUntilDesktop}`,
    sizes: defaultSizes,
  },
};

export const GalleryPreview = ({
  photos,
  variant = "default",
}: GalleryPreviewProps) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { className, sizes } = variants[variant];

  return (
    <>
      <ul className={className}>
        {photos.map(({ src, alt }, index) => (
          <li className={styles.photo} key={src}>
            <button
              className={styles.photoButton}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Powiększ zdjęcie: ${alt}`}
            >
              <Image
                className={styles.photoImage}
                src={src}
                alt={alt}
                fill
                sizes={sizes}
              />
            </button>
          </li>
        ))}
      </ul>
      {activeIndex !== null ? (
        <GalleryViewer
          activeIndex={activeIndex}
          items={photos}
          onClose={() => setActiveIndex(null)}
        />
      ) : null}
    </>
  );
};
