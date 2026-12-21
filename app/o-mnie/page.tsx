import type { Metadata } from "next";

import { BookingCta } from "@/components/booking-cta";
import { PageSection } from "@/components/page-section";
import { aboutPageContent } from "@/data/about";
import { createPageMetadata } from "@/data/page-metadata";

import { AboutHero } from "./components/about-hero";
import { ApproachSection } from "./components/approach-section";
import { TrainingShowcase } from "./components/training-showcase";

export const metadata: Metadata = createPageMetadata({
  title: "O mnie – Wiktoria Warylak, makijaż permanentny Szczecin",
  description:
    "Poznaj Wiktorię Warylak: jej podejście do estetyki i pielęgnacji, certyfikaty oraz filozofię świadomego podkreślania naturalnego piękna w gabinecie w Szczecinie.",
  path: "/o-mnie",
});

export default function AboutPage() {
  const { certificates } = aboutPageContent;

  return (
    <>
      <AboutHero />
      <PageSection
        id="certificates"
        title={certificates.title}
        description={certificates.description}
      >
        <TrainingShowcase />
      </PageSection>
      <ApproachSection />
      <BookingCta />
    </>
  );
}
