import Image from "next/image";

import { AboutStats } from "@/components/about-stats";
import { BookingButton, MessageButton } from "@/components/cta-buttons";
import { aboutPageContent, aboutStats } from "@/data/about";
import aboutHeroImage from "@/public/images/heroes/about/hero.jpg";

import styles from "./about-hero.module.css";

const { titleLines, lead, messageLabel } = aboutPageContent.hero;

export const AboutHero = () => (
  <section className={styles.hero} aria-labelledby="about-hero-title">
    <div className={styles.visual}>
      <Image
        className={styles.image}
        src={aboutHeroImage}
        alt="Wiktoria siedząca na jasnej sofie w gabinecie"
        fill
        preload
        fetchPriority="high"
        placeholder="blur"
        sizes="(min-width: 1024px) 560px, 100vw"
      />
    </div>

    <div className={styles.intro}>
      <h1 id="about-hero-title">
        {titleLines.map((line, index) => (
          <span key={line} className={styles.titleLine}>
            {index > 0 && " "}
            {line}
          </span>
        ))}
      </h1>
    </div>

    <div className={styles.body}>
      <p className={styles.lead}>{lead}</p>

      <div className={styles.summary}>
        <AboutStats
          className={styles.stats}
          stats={[aboutStats.experience, aboutStats.trainings]}
        />

        <div className={`button-group ${styles.actions}`}>
          <BookingButton className={styles.booking} />
          <MessageButton>{messageLabel}</MessageButton>
        </div>
      </div>
    </div>
  </section>
);
