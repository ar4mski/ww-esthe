import { Carousel } from "@/components/carousel/carousel";
import { allTrainings, featuredTrainings } from "@/data/trainings";

import { getTrainingMeta, TrainingCard } from "./training-card";
import { TrainingList } from "./training-list";
import styles from "./training-showcase.module.css";

// Keep in sync with the nth-child rule in .listItems.
const COLLAPSED_COUNT = 4;

export const TrainingShowcase = () => (
  <>
    <Carousel
      as="ul"
      label="Wyróżnione szkolenia"
      className={styles.featured}
    >
      {featuredTrainings.map((training) => (
        <TrainingCard key={training.title} training={training} />
      ))}
    </Carousel>
    <div className={styles.list}>
      <h3>Wszystkie szkolenia</h3>
      <TrainingList hasMore={allTrainings.length > COLLAPSED_COUNT}>
        {allTrainings.map((training) => {
          const meta = getTrainingMeta(training);

          return (
            <li className={styles.item} key={training.title}>
              <p className={styles.itemYear}>{training.date?.slice(0, 4)}</p>
              <p className={styles.itemTitle}>{training.title}</p>
              {meta && <p className={styles.itemMeta}>{meta}</p>}
              <p className={`eyebrow ${styles.itemCategory}`}>
                {training.category}
              </p>
            </li>
          );
        })}
      </TrainingList>
    </div>
  </>
);
