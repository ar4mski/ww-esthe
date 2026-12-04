import Image from "next/image";

import type { FeaturedTraining, Training } from "@/data/trainings";

import styles from "./training-showcase.module.css";
import { TrainingVideo } from "./training-video";

export const getTrainingMeta = ({
  organizer,
  date,
  note,
}: Training & { note?: string }) =>
  [organizer, note, date?.slice(0, 4)].filter(Boolean).join(" · ");

type TrainingCardProps = {
  training: FeaturedTraining;
};

export const TrainingCard = ({ training }: TrainingCardProps) => {
  const { category, title, media } = training;
  const meta = getTrainingMeta(training);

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
      <div className={styles.body}>
        <p className={styles.category}>{category}</p>
        <h3>{title}</h3>
        {meta && <p className={styles.meta}>{meta}</p>}
      </div>
    </li>
  );
};
