import Image from "next/image";

import { AboutStats } from "@/components/about-stats";
import { BookingButton, MessageButton } from "@/components/cta-buttons";
import aboutHeroImage from "@/public/images/heroes/about/hero.jpg";

import styles from "./about-hero.module.css";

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
        <span className={styles.titleLine}>Cześć!</span>{" "}
        <span className={styles.titleLine}>Miło mi, że tu jesteś.</span>
      </h1>
    </div>

    <div className={styles.body}>
      <p className={styles.lead}>
        Nazywam się Wiktoria i od ponad 5 lat rozwijam swoją pasję do branży
        beauty. To, co początkowo było zainteresowaniem estetyką i pielęgnacją,
        z czasem stało się ważną częścią mojego życia zawodowego.
      </p>

      <div className={styles.summary}>
        <AboutStats className={styles.stats} />

        <div className={`button-group ${styles.actions}`}>
          <BookingButton />
          <MessageButton>Napisz do mnie</MessageButton>
        </div>
      </div>
    </div>
  </section>
);
