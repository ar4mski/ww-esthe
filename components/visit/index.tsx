import { MessageButton } from "@/components/cta-buttons";
import { Steps } from "@/components/steps";
import { visitSteps } from "@/data/visit-steps";

import styles from "./visit.module.css";

export const Visit = () => (
  <>
    <Steps
      steps={visitSteps.map((step) => ({
        key: step.title,
        title: <h3>{step.title}</h3>,
        content: <p className={styles.stepText}>{step.text}</p>,
      }))}
    />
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
