import type { ReactNode } from "react";

import styles from "./steps.module.css";

type Step = {
  key: string;
  title: ReactNode;
  content: ReactNode;
};

type StepsProps = {
  steps: Step[];
  /** Desktop alignment: "start" for steps whose content is a list. */
  align?: "center" | "start";
};

export const Steps = ({ steps, align = "center" }: StepsProps) => (
  <ol
    className={`${styles.steps} ${align === "start" ? styles.alignStart : ""}`}
  >
    {steps.map(({ key, title, content }, index) => (
      <li key={key} className={styles.step}>
        <div className={styles.marker} aria-hidden="true">
          <span className={styles.number}>{index + 1}</span>
          <span className={styles.line} />
        </div>
        <div className={styles.content}>
          {title}
          {content}
        </div>
      </li>
    ))}
  </ol>
);
