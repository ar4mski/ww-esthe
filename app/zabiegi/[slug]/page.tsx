import type { Metadata } from "next";
import { Fragment, type CSSProperties } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";

import { BackgroundVideoSection } from "@/components/background-video-section";
import { BookingCta } from "@/components/booking-cta";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { BookingButton, MessageButton } from "@/components/cta-buttons";
import { FaqSection } from "@/components/faq-section";
import type { GalleryCategory } from "@/components/gallery-grid/gallery-items";
import { JsonLd } from "@/components/json-ld";
import { PageSection } from "@/components/page-section";
import { Steps } from "@/components/steps";
import { createPageMetadata, getOgImage } from "@/data/page-metadata";
import { getTreatmentJsonLd } from "@/data/structured-data";
import { getTreatmentShowcase } from "@/data/treatment-showcase";
import { siteConfig } from "@/data/site-config";
import {
  aftercareStages,
  getTreatment,
  getTreatmentFacts,
  getTreatmentImage,
  treatmentPageContent,
  treatments,
} from "@/data/treatments";
import { TreatmentFacts } from "./components/treatment-facts";
import { TreatmentShowcase } from "./components/treatment-showcase";
import styles from "./treatment-detail.module.css";

type TreatmentPageProps = {
  params: Promise<{ slug: string }>;
};

const galleryLinks: Record<string, { category: GalleryCategory }> = {
  "makijaz-permanentny-brwi": {
    category: "makijaz-permanentny-brwi",
  },
  "makijaz-permanentny-ust": {
    category: "makijaz-permanentny-ust",
  },
  "modelowanie-ust": {
    category: "modelowanie-ust",
  },
};

type SectionItemsProps = {
  items: string[];
  className?: string;
  ordered?: boolean;
};

const SectionItems = ({
  items,
  className = "",
  ordered = false,
}: SectionItemsProps) => {
  const List = ordered ? "ol" : "ul";

  return (
    <List
      className={`${styles.list} ${
        ordered ? styles.orderedList : styles.unorderedList
      } ${className}`}
    >
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </List>
  );
};

export function generateStaticParams() {
  return treatments.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: TreatmentPageProps): Promise<Metadata> {
  const { slug } = await params;
  const treatment = getTreatment(slug);

  if (!treatment) {
    return {};
  }

  return createPageMetadata({
    title: treatment.seoTitle ?? `${treatment.title} w Szczecinie`,
    description: treatment.shortDescription,
    path: `/zabiegi/${treatment.slug}`,
    image: getOgImage(getTreatmentImage(treatment.slug), treatment.imageAlt),
  });
}

export default async function TreatmentPage({ params }: TreatmentPageProps) {
  const { slug } = await params;
  const treatment = getTreatment(slug);

  if (!treatment) {
    notFound();
  }

  const { before, after } = treatmentPageContent;
  const galleryLink = galleryLinks[treatment.slug];
  const showcase = getTreatmentShowcase(treatment.slug);
  const facts = getTreatmentFacts(treatment);
  const basicFacts = [facts.price, facts.duration];
  const allFacts = [...basicFacts, facts.recoveryTime, facts.sessionCount];
  const recoveryFacts = [
    facts.recoveryTime,
    ...(facts.finalEffectTime ? [facts.finalEffectTime] : []),
    facts.sessionCount,
  ];
  const heroImageStyle: CSSProperties & Record<`--${string}`, string> =
    treatment.heroImagePosition
      ? { "--hero-image-position": treatment.heroImagePosition }
      : {};

  return (
    <article className={styles.page}>
      <JsonLd data={getTreatmentJsonLd(treatment)} />
      <section
        id="wprowadzenie"
        className={`${styles.hero} ${styles.anchorSection} section-shell text-justified`}
      >
        <div className={styles.heroCopy}>
          <div className={styles.heroIntro}>
            <Breadcrumbs
              trail={[
                { label: "Strona główna", href: "/" },
                { label: "Zabiegi", href: "/zabiegi" },
              ]}
              currentPage={treatment.title}
            />
            <h1 className={styles.heroTitle}>{treatment.title}</h1>
          </div>
          <TreatmentFacts
            id="informacje"
            className={`${styles.mobileHeroFacts} ${styles.anchorSection}`}
            facts={basicFacts}
            label="Cena i czas trwania zabiegu"
          />
          <div className={styles.heroDetails}>
            {treatment.forWho && (
              <>
                <h2 className={styles.heroSubtitle}>
                  {treatment.forWho.heading}
                </h2>
                {treatment.forWho.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </>
            )}
            <div className={`button-group ${styles.heroActions}`}>
              <BookingButton />
              <MessageButton>Zapytaj o ten zabieg</MessageButton>
            </div>
          </div>
        </div>
        <div className={styles.heroImage} style={heroImageStyle}>
          <Image
            className={styles.heroImageFile}
            src={getTreatmentImage(treatment.slug)}
            alt={treatment.imageAlt}
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>
      </section>

      <section
        id="opis-zabiegu"
        className={`${styles.content} ${styles.copyContent} ${styles.anchorSection} section-shell text-justified`}
      >
        <TreatmentFacts
          className={styles.descriptionFacts}
          facts={allFacts}
        />
        <h2>{treatment.description.heading}</h2>
        <div className={styles.copyColumn}>
          {treatment.description.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      {treatment.procedureVideo && (
        <BackgroundVideoSection
          id="zabieg-w-praktyce"
          className={styles.anchorSection}
          description={treatment.procedureVideo.description}
          eyebrow={treatment.procedureVideo.eyebrow}
          src={treatment.procedureVideo.src}
          title={treatment.procedureVideo.title}
        />
      )}

      {showcase && (
        <PageSection
          id="efekty-zabiegu"
          className={`${styles.divider} ${styles.gallerySection} ${styles.anchorSection}`}
          title="Moje prace"
          description="Zobacz wybrane efekty mojej pracy i przekonaj się, jak zabieg może podkreślić Twoje naturalne piękno."
        >
          <TreatmentShowcase
            showcase={showcase}
            galleryHref={
              galleryLink
                ? `/galeria?category=${galleryLink.category}#wszystkie-prace`
                : undefined
            }
          />
        </PageSection>
      )}

      <PageSection
        id="przed-zabiegiem"
        className={`${styles.group} ${styles.beforeGroup} section-surface`}
        eyebrow={before.eyebrow}
        title={before.title}
      >
        <div className={styles.groupColumns}>
          <div id="przygotowanie-do-zabiegu" className={styles.anchorSection}>
            <h3 className={styles.groupHeading}>
              {treatment.preparation.heading}
            </h3>
            <SectionItems
              items={treatment.preparation.items}
              ordered={treatment.preparation.ordered}
            />
          </div>
          <div id="przeciwwskazania" className={styles.anchorSection}>
            <h3 className={styles.groupHeading}>
              {treatment.contraindications.heading}
            </h3>
            {treatment.contraindications.groups.map((group) => (
              <Fragment key={group.heading}>
                <h4 className={`eyebrow ${styles.listLabel}`}>
                  {group.heading}
                </h4>
                <SectionItems
                  className={styles.denseList}
                  items={group.items}
                />
              </Fragment>
            ))}
            <aside className={styles.note}>
              <p className={styles.noteQuestion}>{before.note.question}</p>
              <p className={styles.noteText}>{before.note.text}</p>
              <MessageButton className={styles.noteButton} />
            </aside>
          </div>
        </div>
      </PageSection>

      <PageSection
        id="po-zabiegu"
        className={`${styles.group} ${styles.afterGroup}`}
        eyebrow={after.eyebrow}
        title={after.title}
      >
        <TreatmentFacts
          className={styles.recoveryFacts}
          facts={recoveryFacts}
          label="Gojenie i liczba zabiegów"
        />
        <div className={styles.groupColumns}>
          <div
            id="reakcje-pozabiegowe"
            className={`${styles.anchorSection} text-justified`}
          >
            <h3 className={styles.groupHeading}>
              {treatment.recovery.heading}
            </h3>
            {treatment.recovery.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div id="objawy-pozabiegowe" className={styles.anchorSection}>
            <h4 className={`eyebrow ${styles.listLabel}`}>
              {treatment.recovery.symptomsHeading}
            </h4>
            <SectionItems
              className={`${styles.denseList} ${styles.symptoms}`}
              items={treatment.recovery.symptoms}
            />
          </div>
        </div>
        <div
          id="zalecenia-pozabiegowe"
          className={`${styles.anchorSection} ${styles.aftercare}`}
        >
          <h3 className={styles.groupHeading}>{treatment.aftercare.heading}</h3>
          <Steps
            align="start"
            highlightFirst={false}
            steps={aftercareStages.flatMap(({ key, label }) => {
              const items = treatment.aftercare.stages[key];

              return items
                ? [
                    {
                      key,
                      title: <h4 className="eyebrow">{label}</h4>,
                      content: <SectionItems items={items} />,
                    },
                  ]
                : [];
            })}
          />
          <p className={styles.closing}>
            {treatment.aftercare.contactQuestion}{" "}
            <a
              className="inline-link"
              href={siteConfig.messageUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {after.contact.link}
            </a>
            {after.contact.rest}
          </p>
        </div>
      </PageSection>

      <FaqSection
        className={`${styles.faq} ${styles.divider}`}
        faqs={treatment.faqs}
        id="faq"
        title="Najczęściej zadawane pytania"
      />

      <BookingCta />
    </article>
  );
}
