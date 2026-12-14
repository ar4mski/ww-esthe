import Image from "next/image";

import type { FeaturedTraining, Training } from "@/data/trainings";

import styles from "./training-showcase.module.css";
import { TrainingVideo } from "./training-video";

// The year is shown in its own column, so the meta line leaves it out.
export const getTrainingMeta = ({
  organizer,
  note,
}: Training & { note?: string }) =>
  [organizer, note].filter(Boolean).join(" · ");

export const getTrainingYear = ({ date }: Training) => date?.slice(0, 4);

type TrainingCardProps = {
  training: FeaturedTraining;
};

export const TrainingCard = ({ training }: TrainingCardProps) => {
  const { category, title, media } = training;
  const meta = getTrainingMeta(training);
  const year = getTrainingYear(training);

  return (
    <li className={styles.card}>
      <div className={styles.media}>
        {media.type === "video" ? (
          <TrainingVideo poster={media.poster} src={media.src} />
        ) : (
          <Image
            src={media.src}
            alt={media.alt}
            fill
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 300px, 100vw"
          />
        )}
      </div>
      <div className={styles.caption}>
        {year && (
          <p className={`rule-below ${styles.captionYear}`}>{year}</p>
        )}
        <div className={styles.body}>
          <h3>{title}</h3>
          {meta && <p className={styles.meta}>{meta}</p>}
          <p className={styles.category}>{category}</p>
        </div>
      </div>
    </li>
  );
};
