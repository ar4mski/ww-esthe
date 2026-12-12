import { getImageProps, type StaticImageData } from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { preload } from "react-dom";

import { HeroVideo, type HeroVideoSource } from "./hero-video";
import styles from "./home-hero.module.css";

interface HomeHeroProps {
  title: string;
  // Vertical footage: phones, portrait tablets and narrow windows.
  video: string;
  // The same file at 1080 × 1920 for portrait tablets; phones keep `video`.
  videoLarge: string;
  // Horizontal footage: landscape screens from 1024px.
  desktopVideo: string;
  // First frames of the two edits: shown until the video plays, and instead
  // of it with reduced motion.
  videoPoster: StaticImageData;
  desktopVideoPoster: StaticImageData;
  eyebrow?: string;
  description?: string;
  actions?: ReactNode;
}

// The CSS module repeats DESKTOP_MEDIA; keep them in sync.
const DESKTOP_MEDIA = "(orientation: landscape) and (min-width: 1024px)";
const VIDEO_MEDIA = "(orientation: portrait), (max-width: 1023px)";
const PHONE_MEDIA = "(max-width: 639px)";
const POSTER_SIZES = "100vw";
// Keeps the other screen's image from downloading.
const TRANSPARENT_PIXEL =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

export const HomeHero = ({
  title,
  video,
  videoLarge,
  desktopVideo,
  videoPoster,
  desktopVideoPoster,
  eyebrow,
  description,
  actions,
}: HomeHeroProps) => {
  const posters = [
    { image: videoPoster, media: VIDEO_MEDIA, other: DESKTOP_MEDIA },
    { image: desktopVideoPoster, media: DESKTOP_MEDIA, other: VIDEO_MEDIA },
  ].map(({ image, media, other }) => {
    const { props } = getImageProps({
      alt: "",
      src: image,
      fill: true,
      sizes: POSTER_SIZES,
      loading: "eager",
      fetchPriority: "high",
      className: styles.media,
    });

    // One preload per screen, so each downloads only the image it shows.
    preload(props.src, {
      as: "image",
      imageSrcSet: props.srcSet,
      imageSizes: POSTER_SIZES,
      media,
      fetchPriority: "high",
    });

    return { props, other };
  });

  // getImageProps can't take `placeholder`, so CSS draws the blur behind the
  // opaque image, which covers it once loaded.
  const blurStyle: CSSProperties & Record<`--${string}`, string> = {
    "--hero-blur": `url("${videoPoster.blurDataURL}")`,
    "--hero-blur-desktop": `url("${desktopVideoPoster.blurDataURL}")`,
  };
  // The first matching source plays.
  const videoSources: HeroVideoSource[] = [
    { src: video, media: PHONE_MEDIA },
    { src: videoLarge, media: VIDEO_MEDIA },
    { src: desktopVideo, media: DESKTOP_MEDIA },
  ];

  return (
    <section
      className={styles.hero}
      // SiteHeaderShell turns transparent while this hero is under it.
      data-header-overlay
      aria-labelledby="hero-title"
    >
      <div className={styles.visual} style={blurStyle}>
        {posters.map(({ props, other }) => (
          <picture key={props.src}>
            <source media={other} srcSet={TRANSPARENT_PIXEL} />
            <img {...props} alt="" />
          </picture>
        ))}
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
      {/* After the copy, so the pause button follows the booking button in
          the tab order; z-index puts the video under the shades. */}
      <HeroVideo
        sources={videoSources}
        className={styles.media}
        toggleClassName={styles.videoToggle}
      />
    </section>
  );
};
