import {
  GraduationCap,
  Leaf,
  Quote,
  Target,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

import { BookingCta } from "@/components/booking-cta";
import { PageSection } from "@/components/page-section";
import { aboutPageContent, type AboutValueId } from "@/data/about";
import { createPageMetadata } from "@/data/page-metadata";

import styles from "./about.module.css";
import { AboutHero } from "./components/about-hero";
import { TrainingShowcase } from "./components/training-showcase";

export const metadata: Metadata = createPageMetadata({
  title: "O mnie – Wiktoria Warylak, makijaż permanentny Szczecin",
  description:
    "Poznaj Wiktorię Warylak: jej podejście do estetyki i pielęgnacji, certyfikaty oraz filozofię świadomego podkreślania naturalnego piękna w gabinecie w Szczecinie.",
  path: "/o-mnie",
});

const valueIcons: Record<AboutValueId, LucideIcon> = {
  precision: Target,
  individual: UserRound,
  natural: Leaf,
};

export default function AboutPage() {
  const { knowledge, values, belief, certificates } = aboutPageContent;

  return (
    <>
      <AboutHero />
      <section
        className={`section-shell section-tinted ${styles.knowledge}`}
        aria-labelledby="knowledge-title"
      >
        <div>
          <p className="eyebrow">{knowledge.eyebrow}</p>
          <h2 id="knowledge-title">{knowledge.title}</h2>
        </div>
        <div className={styles.knowledgeCopy}>
          <GraduationCap
            className={`icon ${styles.knowledgeIcon}`}
            aria-hidden="true"
          />
          <p>{knowledge.text}</p>
        </div>
      </section>
      <PageSection
        id="values"
        title={values.title}
        description={values.description}
      >
        <ul className={styles.values}>
          {values.items.map(({ id, title, text }) => {
            const Icon = valueIcons[id];

            return (
              <li key={id} className={styles.value}>
                <span className={styles.iconCircle} aria-hidden="true">
                  <Icon className="icon" />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            );
          })}
        </ul>
      </PageSection>
      <section
        className={`section-shell section-tinted ${styles.belief}`}
        aria-labelledby="belief-title"
      >
        <div className={styles.imageFrame}>
          <Image
            className={styles.image}
            src="/images/gallery/inne/social-02.jpg"
            alt=""
            fill
            sizes="(min-width: 1024px) 320px, (min-width: 640px) 40vw, 100vw"
          />
        </div>
        <blockquote className={styles.quote}>
          <Quote className={`icon ${styles.quoteIcon}`} aria-hidden="true" />
          <h2 id="belief-title">{belief.title}</h2>
          <p>{belief.text}</p>
        </blockquote>
      </section>
      <PageSection
        id="certificates"
        title={certificates.title}
        description={certificates.description}
      >
        <TrainingShowcase />
      </PageSection>
      <BookingCta />
    </>
  );
}
