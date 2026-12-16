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

  return (
    <section
      aria-label={title ? undefined : eyebrow ?? description ?? "Wideo"}
      aria-labelledby={title ? titleId : undefined}
      className={`section-shell ${styles.section} ${className}`}
      id={id}
    >
      {title && (
        <header className="section-heading">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2 id={titleId}>{title}</h2>
          {description && <p>{description}</p>}
        </header>
      )}
      <div className={styles.visual} aria-hidden="true">
        <BackgroundVideo className={styles.video} mobileOnly src={src} />
      </div>
    </section>
  );
};
