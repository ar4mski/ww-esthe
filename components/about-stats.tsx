import { serifFont } from "./serif-font";
import styles from "./about-stats.module.css";

type AboutStatsProps = {
  className?: string;
};

export const AboutStats = ({ className = "" }: AboutStatsProps) => (
  <dl className={`${styles.stats} ${serifFont.variable} ${className}`}>
    <div>
      <dt>5+ lat</dt>
      <dd>pasji i pracy w branży beauty</dd>
    </div>
    <div>
      <dt>III rok</dt>
      <dd>studiów na kierunku pielęgniarstwo</dd>
    </div>
  </dl>
);
