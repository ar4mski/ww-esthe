import { serifFont } from "@/components/serif-font";
import type { TreatmentFact } from "@/data/treatments";

import styles from "./treatment-facts.module.css";

type TreatmentFactsProps = {
  facts: TreatmentFact[];
  className?: string;
  id?: string;
  label?: string;
};

export const TreatmentFacts = ({
  facts,
  className = "",
  id,
  label = "Informacje o zabiegu",
}: TreatmentFactsProps) => (
  <dl
    id={id}
    className={`${styles.facts} ${serifFont.variable} ${className}`}
    aria-label={label}
  >
    {facts.map(({ label: factLabel, value, long, note }) => (
      <div key={factLabel}>
        <dt className={long ? styles.longValue : undefined}>{value}</dt>
        <dd>
          {factLabel}
          {note && <span className={styles.note}>{note}</span>}
        </dd>
      </div>
    ))}
  </dl>
);
