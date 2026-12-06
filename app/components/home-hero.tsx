import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

import { BackgroundVideo } from "@/components/background-video";

import styles from "./home-hero.module.css";

interface HomeHeroProps {
  title: string;
  video: string;
  // Shown until the video plays, and instead of it with reduced motion.
  videoPoster: StaticImageData;
  eyebrow?: string;
  description?: string;
  actions?: ReactNode;
}

export const HomeHero = ({
  title,
  video,
  videoPoster,
  eyebrow,
  description,
  actions,
}: HomeHeroProps) => (
  <section
    className={styles.hero}
    // SiteHeaderShell turns transparent while this hero is under it.
    data-header-overlay
    aria-labelledby="hero-title"
  >
    <div className={styles.visual}>
      <Image
        className={styles.media}
        src={videoPoster}
        alt=""
        fill
        preload
        placeholder="blur"
        sizes="100vw"
      />
      <BackgroundVideo className={styles.media} src={video} />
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
