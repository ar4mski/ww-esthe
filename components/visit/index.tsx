import { siteConfig } from "@/data/site-config";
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
    <p className={styles.visitAction}>
      <a
        className="text-link"
        href={siteConfig.bookingUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        Umów konsultację
      </a>
    </p>
  </>
);
