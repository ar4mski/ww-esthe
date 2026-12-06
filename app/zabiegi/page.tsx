import type { Metadata } from "next";

import { BookingCta } from "@/components/booking-cta";
import { TreatmentCard } from "@/components/treatment-card";
import { createPageMetadata } from "@/data/page-metadata";
import { treatments } from "@/data/treatments";

export const metadata: Metadata = createPageMetadata({
  title: "Zabiegi: brwi, usta, laser, kosmetologia estetyczna – Szczecin",
  description:
    "Makijaż permanentny, modelowanie ust i zabiegi kosmetologii estetycznej w Szczecinie. Poznaj przebieg zabiegów, przygotowanie i zalecenia pozabiegowe.",
  path: "/zabiegi",
});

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
        {treatments.map((treatment) => (
          <TreatmentCard key={treatment.slug} treatment={treatment} />
        ))}
      </div>
      <BookingCta />
    </>
  );
}
