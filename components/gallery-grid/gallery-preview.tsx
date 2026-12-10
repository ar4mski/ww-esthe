"use client";

import Image from "next/image";
import { useState } from "react";

import type { ShowcasePhoto } from "@/data/treatment-showcase";

import styles from "./gallery-preview.module.css";
import { GalleryViewer } from "./gallery-viewer";

type GalleryPreviewProps = {
  photos: ShowcasePhoto[];
  variant?: "default" | "bleed";
};

const photoSizes = {
  default: "(min-width: 1024px) 20vw, (min-width: 640px) 25vw, 50vw",
  bleed: "(min-width: 1024px) min(12.5vw, 240px), (min-width: 640px) 25vw, 50vw",
};

export const GalleryPreview = ({
  photos,
  variant = "default",
}: GalleryPreviewProps) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <ul
        className={
          variant === "bleed"
            ? `${styles.photos} ${styles.photosBleed}`
            : styles.photos
        }
      >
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
                sizes={photoSizes[variant]}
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
