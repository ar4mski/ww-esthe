import type { AboutStat } from "@/data/about";

import { serifFont } from "./serif-font";
import styles from "./about-stats.module.css";

type AboutStatsProps = {
  stats: AboutStat[];
  className?: string;
};

export const AboutStats = ({ stats, className = "" }: AboutStatsProps) => (
  <dl className={`${styles.stats} ${serifFont.variable} ${className}`}>
    {stats.map(({ value, label }) => (
      <div key={value}>
        <dt>{value}</dt>
        <dd>{label}</dd>
      </div>
    ))}
  </dl>
);
