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
import { homeHeroTitle, homePageContent } from "@/data/home";
import { createPageMetadata } from "@/data/page-metadata";
import { siteConfig } from "@/data/site-config";
import {
  getLocalBusinessJsonLd,
  getWebSiteJsonLd,
} from "@/data/structured-data";
import { treatments } from "@/data/treatments";
import homeDesktopCutout from "@/public/images/heroes/home/desktop-cutout.webp";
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
  const { hero, treatments: treatmentsSection, about, visit, gallery, blog } =
    homePageContent;

  return (
    <>
      <JsonLd data={getWebSiteJsonLd()} />
      <JsonLd data={getLocalBusinessJsonLd()} />
      <HomeHero
        eyebrow={hero.eyebrow}
        title={homeHeroTitle}
        description={hero.description}
        video="/video/hero-home.mp4"
        videoPoster={homeVideoPoster}
        desktopCutout={homeDesktopCutout}
        actions={
          <>
            <BookingButton />
          </>
        }
      />

      <PageSection
        id="popularne-zabiegi"
        title={treatmentsSection.title}
        description={treatmentsSection.description}
        action={
          <Link className={`text-link ${styles.desktopLink}`} href="/zabiegi">
            {treatmentsSection.allLink}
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
            title={treatmentsSection.moreCard.title}
            text={treatmentsSection.moreCard.text}
            linkLabel={treatmentsSection.allLink}
            variant="monogram"
          />
        </Carousel>
      </PageSection>

      <AboutMe title={about.title} text={about.text} wide />

      <PageSection
        id="wizyta-krok-po-kroku"
        className={`section-surface ${styles.visitSection}`}
        headingClassName={styles.visitHeading}
        title={visit.title}
        description={visit.description}
      >
        <Visit />
      </PageSection>

      <PageSection
        id="homepage-gallery"
        className={styles.gallerySection}
        title={gallery.title}
        description={gallery.description}
      >
        <HomeShowcase />
      </PageSection>

      {siteConfig.googleReviews.enabled && <GoogleReviews />}

      {latestPosts.length > 0 && (
        <PageSection
          id="homepage-blog"
          title={blog.title}
          description={blog.description}
          action={
            <Link className={`text-link ${styles.desktopLink}`} href="/blog">
              {blog.allLink}
            </Link>
          }
        >
          <Carousel label="Blog" className={styles.blogGrid}>
            {latestPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
            <CarouselMoreCard
              href="/blog"
              title={blog.moreCard.title}
              text={blog.moreCard.text}
              linkLabel={blog.moreCard.linkLabel}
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
