import type { Metadata } from "next";

import { BookingCta } from "@/components/booking-cta";
import { TreatmentCard } from "@/components/treatment-card";
import { createPageMetadata } from "@/data/page-metadata";
import {
  featuredTreatmentSlugs,
  getTreatment,
  type Treatment,
  treatments,
} from "@/data/treatments";

import styles from "./treatment.module.css";

export const metadata: Metadata = createPageMetadata({
  title: "Zabiegi: brwi, usta, laser, kosmetologia estetyczna – Szczecin",
  description:
    "Makijaż permanentny, modelowanie ust i zabiegi kosmetologii estetycznej w Szczecinie. Poznaj przebieg zabiegów, przygotowanie i zalecenia pozabiegowe.",
  path: "/zabiegi",
});

const featuredTreatments = featuredTreatmentSlugs
  .map(getTreatment)
  .filter((treatment): treatment is Treatment => Boolean(treatment));

const otherTreatments = treatments.filter(
  (treatment) => !featuredTreatmentSlugs.includes(treatment.slug),
);

export default function TreatmentsPage() {
  return (
    <>
      <div className="section-shell">
        <header className="section-heading">
          <h1>Zabiegi</h1>
          <p>
            Poznaj przebieg zabiegów, przygotowanie, przeciwwskazania oraz
            zalecenia pozabiegowe.
          </p>
        </header>

        <section aria-labelledby="najczesciej-wybierane">
          <p className={`eyebrow ${styles.label}`} id="najczesciej-wybierane">
            Najczęściej wybierane
          </p>
          <div className={styles.grid}>
            {featuredTreatments.map((treatment, index) => (
              <TreatmentCard
                key={treatment.slug}
                treatment={treatment}
                // The first card is above the fold on every screen size.
                preload={index === 0}
                variant="grid"
              />
            ))}
          </div>
        </section>

        <section aria-labelledby="poznaj-tez" className={styles.rest}>
          <p className={`eyebrow ${styles.label}`} id="poznaj-tez">
            Poznaj też
          </p>
          <div className={styles.grid}>
            {otherTreatments.map((treatment) => (
              <TreatmentCard
                key={treatment.slug}
                treatment={treatment}
                variant="grid"
              />
            ))}
          </div>
        </section>
      </div>
      <BookingCta />
    </>
  );
}
