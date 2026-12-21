import Image from "next/image";

import { aboutPageContent } from "@/data/about";

import styles from "./approach-section.module.css";

const { eyebrow, title, paragraphs, image } = aboutPageContent.approach;

export const ApproachSection = () => (
  <section
    className={`section-shell ${styles.approach}`}
    aria-labelledby="approach-title"
  >
    <div className={styles.visual}>
      <Image
        className={styles.image}
        src={image.src}
        alt={image.alt}
        fill
        sizes="(min-width: 1024px) 760px, (min-width: 640px) 50vw, 100vw"
      />
    </div>

    <div className={styles.intro}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id="approach-title">{title}</h2>
    </div>

    <div className={styles.body}>
      {paragraphs.map((paragraph) => (
        <p key={paragraph} className={styles.lead}>
          {paragraph}
        </p>
      ))}
    </div>
  </section>
);
