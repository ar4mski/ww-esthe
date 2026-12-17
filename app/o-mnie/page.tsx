import { GraduationCap, Leaf, Quote, Target, UserRound } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

import { BookingCta } from "@/components/booking-cta";
import { PageSection } from "@/components/page-section";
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

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <section
        className={`section-shell section-tinted ${styles.knowledge}`}
        aria-labelledby="knowledge-title"
      >
        <div>
          <p className="eyebrow">Doświadczenie i wiedza</p>
          <h2 id="knowledge-title">Estetyka poparta wiedzą medyczną.</h2>
        </div>
        <div className={styles.knowledgeCopy}>
          <GraduationCap
            className={`icon ${styles.knowledgeIcon}`}
            aria-hidden="true"
          />
          <p>
            Obecnie jestem studentką III roku pielęgniarstwa. Połączenie
            doświadczenia zdobywanego w branży beauty z wiedzą medyczną pozwala
            mi jeszcze lepiej rozumieć potrzeby skóry, znaczenie bezpieczeństwa
            oraz świadomego podejścia do wykonywanych zabiegów.
          </p>
        </div>
      </section>
      <PageSection
        id="values"
        title="W swojej pracy szczególnie cenię"
        description="Zależy mi, aby każda osoba, która przekracza próg mojego gabinetu, czuła się zaopiekowana, wysłuchana i pewna, że jest w dobrych rękach."
      >
        <ul className={styles.values}>
          <li className={styles.value}>
            <span className={styles.iconCircle} aria-hidden="true">
              <Target className="icon" />
            </span>
            <h3>Dokładność</h3>
            <p>
              Ważne są dla mnie bezpieczeństwo, precyzja oraz świadomy dobór
              odpowiednich metod.
            </p>
          </li>
          <li className={styles.value}>
            <span className={styles.iconCircle} aria-hidden="true">
              <UserRound className="icon" />
            </span>
            <h3>Indywidualne podejście</h3>
            <p>
              Do każdego zabiegu podchodzę indywidualnie, zwracając uwagę nie
              tylko na oczekiwania, ale również na potrzeby i możliwości skóry.
            </p>
          </li>
          <li className={styles.value}>
            <span className={styles.iconCircle} aria-hidden="true">
              <Leaf className="icon" />
            </span>
            <h3>Naturalność</h3>
            <p>
              Estetyka nie powinna zmieniać tego, kim jesteś – ma podkreślać to,
              co już w Tobie piękne.
            </p>
          </li>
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
          <h2 id="belief-title">Wierzę, że piękno nie wymaga przesady.</h2>
          <p>
            Najbardziej cenię efekty, które podkreślają naturalne atuty,
            harmonizują z urodą i pozwalają poczuć się dobrze we własnej skórze.
          </p>
        </blockquote>
      </section>
      <PageSection
        id="certificates"
        title="Kwalifikacje, które stoją za każdym zabiegiem."
        description="Nieustannie poszerzam swoją wiedzę i rozwijam umiejętności, ponieważ uważam, że w tej branży nauka nigdy się nie kończy. Poniżej znajdziesz ukończone szkolenia wraz z certyfikatami."
      >
        <TrainingShowcase />
      </PageSection>
      <BookingCta />
    </>
  );
}
