import { MessageButton } from "@/components/cta-buttons";
import { visitSteps } from "@/data/visit-steps";

import styles from "./visit.module.css";

export const Visit = () => (
  <>
    <ol className={styles.visitSteps}>
      {visitSteps.map((step) => (
        <li key={step.number} className={styles.visitStep}>
          <div className={styles.stepMarker} aria-hidden="true">
            <span className={styles.stepNumber}>{step.number}</span>
            <span className={styles.stepLine} />
          </div>
          <div className={styles.stepContent}>
            <h3>{step.title}</h3>
            <p className={styles.stepText}>{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
    {/* Readers here are still choosing a treatment, so the question comes
        first; booking stays in the hero and BookingCta. */}
    <div
      className={`button-group ${styles.visitAction}`}
      data-analytics-location="visit"
    >
      <MessageButton>Zapytaj o zabieg</MessageButton>
    </div>
  </>
);
