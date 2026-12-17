import Image from "next/image";
import Link from "next/link";

import { aboutStats } from "@/data/about";

import { AboutStats } from "./about-stats";
import styles from "./about-me.module.css";

type AboutMeProps = {
  title: string;
  text: string;
  wide?: boolean;
};

export const AboutMe = ({ title, text, wide = false }: AboutMeProps) => (
  <section
    id="o-mnie"
    className={wide ? `${styles.about} ${styles.wide}` : styles.about}
    aria-labelledby="o-mnie-title"
  >
    <div className={styles.visual}>
      <Image
        className={styles.image}
        src="/images/heroes/about/hero.jpg"
        alt="Wiktoria Warylak siedząca na jasnej sofie w gabinecie"
        fill
        sizes={
          wide
            ? "(min-width: 1024px) 760px, (min-width: 640px) 50vw, 100vw"
            : "(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw"
        }
      />
    </div>

    <div className={styles.intro}>
      <p className="eyebrow">O mnie</p>
      <h2 id="o-mnie-title">{title}</h2>
    </div>

    <div className={styles.body}>
      <p className={styles.lead}>{text}</p>

      <div className={styles.summary}>
        <AboutStats
          className={styles.stats}
          stats={[aboutStats.experience, aboutStats.nursing]}
        />

        <Link
          className={`button button-secondary ${styles.action}`}
          href="/o-mnie"
        >
          Poznaj mnie
        </Link>
      </div>
    </div>
  </section>
);
