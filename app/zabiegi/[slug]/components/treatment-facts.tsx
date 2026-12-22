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
    {facts.map(({ label: factLabel, value }) => (
      <div key={factLabel}>
        <dt>{value}</dt>
        <dd>{factLabel}</dd>
      </div>
    ))}
  </dl>
);
