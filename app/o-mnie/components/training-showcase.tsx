import { allTrainings, featuredTrainings } from "@/data/trainings";

import { getTrainingMeta, TrainingCard } from "./training-card";
import styles from "./training-showcase.module.css";

export const TrainingShowcase = () => (
  <>
    <ul className={styles.featured}>
      {featuredTrainings.map((training) => (
        <TrainingCard key={training.title} training={training} />
      ))}
    </ul>
    <div className={styles.list}>
      <h3>Wszystkie szkolenia</h3>
      <ul className={styles.listItems}>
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
      </ul>
    </div>
  </>
);
