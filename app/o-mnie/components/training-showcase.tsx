import { featuredTrainings, otherTrainings } from "@/data/trainings";

import { getTrainingMeta, TrainingCard } from "./training-card";
import styles from "./training-showcase.module.css";

export const TrainingShowcase = () => (
  <>
    <ul className={styles.featured}>
      {featuredTrainings.map((training) => (
        <TrainingCard key={training.title} training={training} />
      ))}
    </ul>
    {otherTrainings.length > 0 && (
      <div className={styles.others}>
        <h3>Pozostałe szkolenia</h3>
        <ul className={styles.otherList}>
          {otherTrainings.map((training) => {
            const meta = getTrainingMeta(training);

            return (
              <li className={styles.otherItem} key={training.title}>
                <p className={styles.category}>{training.category}</p>
                <p className={styles.otherTitle}>{training.title}</p>
                {meta && <p className={styles.meta}>{meta}</p>}
              </li>
            );
          })}
        </ul>
      </div>
    )}
  </>
);
