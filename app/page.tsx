import type { Metadata } from "next";
import Link from "next/link";

import { BlogCard } from "@/components/blog/blog-card";
import { BookingCta } from "@/components/booking-cta";
import { Carousel } from "@/components/carousel/carousel";
import { BookingButton } from "@/components/cta-buttons";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { PageSection } from "@/components/page-section";
import { TreatmentCard } from "@/components/treatment-card";
import { getAllPosts } from "@/data/blog";
import { createPageMetadata } from "@/data/page-metadata";
import { siteConfig } from "@/data/site-config";
import {
  getLocalBusinessJsonLd,
  getWebSiteJsonLd,
} from "@/data/structured-data";
import { treatments } from "@/data/treatments";
import homeVideoPoster from "@/public/images/heroes/home/video-poster.jpg";

import { AboutMe } from "@/components/about-me";
import { GoogleReviews } from "@/components/google-reviews";
import { Visit } from "@/components/visit";
import { HomeShowcase } from "./components/home-showcase";
import styles from "./homepage.module.css";

export const metadata: Metadata = createPageMetadata({
  title: "Makijaż permanentny i powiększanie ust w Szczecinie",
  description: siteConfig.description,
  path: "/",
});

export default async function Home() {
  const latestPosts = (await getAllPosts()).slice(0, 3);

  return (
    <>
      <JsonLd data={getWebSiteJsonLd()} />
      <JsonLd data={getLocalBusinessJsonLd()} />
      <PageHero
        eyebrow="Estetyka, która zaczyna się od Ciebie"
        title="Naturalne piękno w dobrych rękach."
        description="Makijaż permanentny, modelowanie ust i kosmetologia estetyczna w Szczecinie."
        desktopImage="/images/heroes/home/desktop.jpg"
        video="/video/hero-home.mp4"
        videoPoster={homeVideoPoster}
        imageAlt={`Portret klientki ${siteConfig.businessName}`}
        actions={
          <>
            <BookingButton />
          </>
        }
      />

      <PageSection
        id="popularne-zabiegi"
        eyebrow="Oferta"
        title="Zabiegi"
        description="Wybrane zabiegi dopasowane do Twoich potrzeb."
        action={
          <Link className="text-link" href="/zabiegi">
            Poznaj całą ofertę
          </Link>
        }
      >
        <Carousel label="Zabiegi" className={styles.grid}>
          {treatments.slice(0, 4).map((treatment) => (
            <TreatmentCard
              key={treatment.slug}
              treatment={treatment}
              variant="grid"
            />
          ))}
        </Carousel>
      </PageSection>

      <AboutMe
        title="Estetyka poparta wiedzą medyczną."
        text="Certyfikowane szkolenia z zabiegów makijażu permanentnego, modelowania ust, stymulatorów tkankowych i wielu innych."
      />

      <PageSection
        id="wizyta-krok-po-kroku"
        className={styles.visitSection}
        headingClassName={styles.visitHeading}
        eyebrow="Moje podejście"
        title="Twoja wizyta krok po kroku"
        description="Bez pośpiechu i niespodzianek. Zanim zaczniemy, wiesz dokładnie, co Cię czeka."
      >
        <Visit />
      </PageSection>

      <PageSection
        id="homepage-gallery"
        eyebrow="Efekty"
        title="Moje prace"
        description={`Zobacz efekty zabiegów i poznaj estetykę ${siteConfig.businessName}.`}
      >
        <HomeShowcase />
      </PageSection>

      {siteConfig.googleReviews.enabled && <GoogleReviews />}

      {latestPosts.length > 0 && (
        <PageSection
          id="homepage-blog"
          eyebrow="Blog"
          title="Wiedza o pięknie"
          action={
            <Link className="text-link" href="/blog">
              Wszystkie artykuły
            </Link>
          }
        >
          <Carousel label="Blog" className={styles.blogGrid}>
            {latestPosts.map((post) => (
              <BlogCard key={post.slug} post={post} compact />
            ))}
          </Carousel>
        </PageSection>
      )}
      <BookingCta />
    </>
  );
}
