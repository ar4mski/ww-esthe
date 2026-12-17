import { serifFont } from "@/components/serif-font";
import { aboutPageContent, aboutStats } from "@/data/about";

import styles from "./nursing-section.module.css";

const { eyebrow, title, text, items } = aboutPageContent.nursing;
const stat = aboutStats.nursing;

export const NursingSection = () => (
  <section
    className={`section-shell section-tinted ${styles.nursing}`}
    aria-labelledby="nursing-title"
  >
    <div className={styles.intro}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id="nursing-title">{title}</h2>
      <p className={styles.lead}>{text}</p>
    </div>

    <dl className={`${styles.stat} ${serifFont.variable}`}>
      <dt>{stat.value}</dt>
      <dd>{stat.label}</dd>
    </dl>

    <ul className={styles.items}>
      {items.map((item) => (
        <li key={item.title} className={styles.item}>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </li>
      ))}
    </ul>
  </section>
);
