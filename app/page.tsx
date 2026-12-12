import type { Metadata } from "next";
import Link from "next/link";

import { BlogCard } from "@/components/blog/blog-card";
import { BookingCta } from "@/components/booking-cta";
import { Carousel } from "@/components/carousel/carousel";
import { CarouselMoreCard } from "@/components/carousel/carousel-more-card";
import { BookingButton } from "@/components/cta-buttons";
import { JsonLd } from "@/components/json-ld";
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
import homeDesktopVideoPoster from "@/public/images/heroes/home/desktop-video-poster.jpg";
import homeVideoPoster from "@/public/images/heroes/home/video-poster.jpg";

import { AboutMe } from "@/components/about-me";
import { GoogleReviews } from "@/components/google-reviews";
import { Visit } from "@/components/visit";
import { HomeHero } from "./components/home-hero";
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
      <HomeHero
        eyebrow="Estetyka, która zaczyna się od Ciebie"
        title="Naturalne piękno w dobrych rękach."
        description="Makijaż permanentny, modelowanie ust i kosmetologia estetyczna w Szczecinie."
        video="/video/hero-home-720.mp4"
        videoLarge="/video/hero-home-1080.mp4"
        desktopVideo="/video/hero-home-desktop.mp4"
        videoPoster={homeVideoPoster}
        desktopVideoPoster={homeDesktopVideoPoster}
        actions={
          <>
            <BookingButton />
          </>
        }
      />

      <PageSection
        id="popularne-zabiegi"
        title="Zabiegi"
        description="Wybrane zabiegi dopasowane do Twoich potrzeb."
        action={
          <Link className={`text-link ${styles.desktopLink}`} href="/zabiegi">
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
          <CarouselMoreCard
            href="/zabiegi"
            title="Wszystkie zabiegi"
            text="Stymulatory tkankowe, radiofrekwencja mikroigłowa, laserowe usuwanie makijażu permanentnego i inne zabiegi kosmetologii estetycznej."
            linkLabel="Poznaj całą ofertę"
            variant="monogram"
          />
        </Carousel>
      </PageSection>

      <AboutMe
        title="Estetyka poparta wiedzą medyczną."
        text="Certyfikowane szkolenia z zabiegów makijażu permanentnego, modelowania ust, stymulatorów tkankowych i wielu innych."
        wide
      />

      <PageSection
        id="wizyta-krok-po-kroku"
        className={`section-surface ${styles.visitSection}`}
        headingClassName={styles.visitHeading}
        title="Twoja wizyta krok po kroku"
        description="Bez pośpiechu i niespodzianek. Zanim zaczniemy, wiesz dokładnie, co Cię czeka."
      >
        <Visit />
      </PageSection>

      <PageSection
        id="homepage-gallery"
        className={styles.gallerySection}
        title="Moje prace"
        description="Zobacz efekty zabiegów i poznaj moją estetykę."
      >
        <HomeShowcase />
      </PageSection>

      {siteConfig.googleReviews.enabled && <GoogleReviews />}

      {latestPosts.length > 0 && (
        <PageSection
          id="homepage-blog"
          title="Wiedza o pięknie"
          description="Piszę o tym, o co najczęściej pytacie mnie w gabinecie: jak się przygotować, czego się spodziewać i jak dbać o efekt."
          action={
            <Link className={`text-link ${styles.desktopLink}`} href="/blog">
              Wszystkie artykuły
            </Link>
          }
        >
          <Carousel label="Blog" className={styles.blogGrid}>
            {latestPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
            <CarouselMoreCard
              href="/blog"
              title="Wszystkie artykuły"
              text="Praktyczne porady o pielęgnacji i zabiegach – wszystko, co warto wiedzieć przed wizytą i po niej."
              linkLabel="Czytaj więcej"
              variant="minimal"
              image="/images/gallery/inne/social-10.jpg"
            />
          </Carousel>
        </PageSection>
      )}
      <BookingCta />
    </>
  );
}
