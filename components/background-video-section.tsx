import { useId } from "react";

import { BackgroundVideo } from "./background-video";
import styles from "./background-video.module.css";

type BackgroundVideoSectionProps = {
  className?: string;
  description?: string;
  eyebrow?: string;
  id?: string;
  src: string;
  title?: string;
};

// Phones only: hidden from 640px, where the video neither shows nor downloads.
export const BackgroundVideoSection = ({
  className = "",
  description,
  eyebrow,
  id,
  src,
  title,
}: BackgroundVideoSectionProps) => {
  const titleId = useId();
  const hasCopy = Boolean(eyebrow || title || description);

  return (
    <section
      aria-label={title ? undefined : eyebrow ?? description ?? "Wideo"}
      aria-labelledby={title ? titleId : undefined}
      className={`section-shell ${styles.section} ${className}`}
      id={id}
    >
      <div className={styles.feature}>
        {hasCopy && (
          <div className={styles.copy}>
            {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
            {title && <h2 id={titleId}>{title}</h2>}
            {description && <p className={styles.description}>{description}</p>}
          </div>
        )}
        <div className={styles.visual} aria-hidden="true">
          <BackgroundVideo className={styles.video} mobileOnly src={src} />
          <div className={styles.overlay} />
        </div>
      </div>
    </section>
  );
};
