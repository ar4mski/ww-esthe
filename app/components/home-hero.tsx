import { getImageProps, type StaticImageData } from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { preload } from "react-dom";

import { BackgroundVideo } from "@/components/background-video";

import styles from "./home-hero.module.css";

interface HomeHeroProps {
  title: string;
  video: string;
  // Shown until the video plays, and instead of it with reduced motion.
  videoPoster: StaticImageData;
  // Temporary, on wide landscape screens until horizontal footage exists.
  desktopCutout: StaticImageData;
  eyebrow?: string;
  description?: string;
  actions?: ReactNode;
}

// The CSS module repeats PHOTO_MEDIA; keep them in sync.
const PHOTO_MEDIA = "(orientation: landscape) and (min-width: 1024px)";
const VIDEO_MEDIA = "(orientation: portrait), (max-width: 1023px)";
const POSTER_SIZES = "100vw";
const CUTOUT_SIZES = "89vh";
// Keeps the other screen's image from downloading.
const TRANSPARENT_PIXEL =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

export const HomeHero = ({
  title,
  video,
  videoPoster,
  desktopCutout,
  eyebrow,
  description,
  actions,
}: HomeHeroProps) => {
  const { props: posterProps } = getImageProps({
    alt: "",
    src: videoPoster,
    fill: true,
    sizes: POSTER_SIZES,
    loading: "eager",
    fetchPriority: "high",
    className: styles.media,
  });
  const { props: cutoutProps } = getImageProps({
    alt: "",
    src: desktopCutout,
    sizes: CUTOUT_SIZES,
    loading: "eager",
    fetchPriority: "high",
    className: styles.cutout,
  });

  // One preload per screen, so each downloads only the image it shows.
  preload(posterProps.src, {
    as: "image",
    imageSrcSet: posterProps.srcSet,
    imageSizes: POSTER_SIZES,
    media: VIDEO_MEDIA,
    fetchPriority: "high",
  });
  preload(cutoutProps.src, {
    as: "image",
    imageSrcSet: cutoutProps.srcSet,
    imageSizes: CUTOUT_SIZES,
    media: PHOTO_MEDIA,
    fetchPriority: "high",
  });

  // getImageProps can't take `placeholder`, so CSS draws the blur behind the
  // opaque image, which covers it once loaded.
  const blurStyle: CSSProperties & Record<`--${string}`, string> = {
    "--hero-blur": `url("${videoPoster.blurDataURL}")`,
  };

  return (
    <section
      className={styles.hero}
      // SiteHeaderShell turns transparent while this hero is under it.
      data-header-overlay
      aria-labelledby="hero-title"
    >
      <div className={styles.visual} style={blurStyle}>
        <picture>
          <source media={PHOTO_MEDIA} srcSet={TRANSPARENT_PIXEL} />
          <img {...posterProps} alt="" />
        </picture>
        <picture>
          <source media={VIDEO_MEDIA} srcSet={TRANSPARENT_PIXEL} />
          <img {...cutoutProps} alt="" />
        </picture>
        <BackgroundVideo
          className={styles.media}
          src={video}
          media={VIDEO_MEDIA}
        />
      </div>
      <div className={styles.overlay} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.content}>
          {eyebrow && <p className={`rule-below ${styles.eyebrow}`}>{eyebrow}</p>}
          <h1 id="hero-title">{title}</h1>
          {description && <p className={styles.description}>{description}</p>}

          {actions && (
            <div className={`button-group ${styles.actions}`}>{actions}</div>
          )}
        </div>
      </div>
      <span className={styles.scrollCue} aria-hidden="true" />
    </section>
  );
};
