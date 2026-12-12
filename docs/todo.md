# Before launch – to do

Everything still open before and right after the production launch. Remove an item once it is done; record lasting choices in [decisions.md](decisions.md).

## Content from the owner (blockers)

- [ ] **Trainings on `/o-mnie`** (`data/trainings.ts`, working data from the design):
  - the full list from the owner (category, title, organizer, date) and which 3 are featured;
  - the date of the Oliwia Prabucka training; the spelling "Grochulska" and the date (7–10 Nov 2022);
  - consent of the models and trainers who appear in the Instagram videos and photo;
  - the IN SKIN video has a burnt-in "SZKOLENIE" caption: keep it or find another clip;
  - year only (now) or month and year;
  - two trainings in one card (as IN SKIN today) or a separate card for each featured training.
- [ ] **Before/after photos:** `data/before-after.ts` has only the lip modelling category. Add „Makijaż permanentny ust” and „Makijaż permanentny brwi” once real photos are available.
- [ ] **Copy review:** the home hero text and the `/o-mnie` descriptions.
- [ ] **Visit step 1 text** (`data/visit-steps.ts`): the shorter „Rozmawiamy o Twoich oczekiwaniach. Konsultacja trwa 15–30 minut i jest częścią każdej wizyty.” (shown at every width) needs the owner's approval.
- [ ] **Treatment page group copy** (`treatmentPageContent` in `data/treatments.ts`, same on every treatment): the headings "Przed zabiegiem" / „Jak się przygotować i kiedy zabieg nie jest dla Ciebie”, "Po zabiegu" / „Gojenie i pielęgnacja” and the note „Nie wiesz, czy coś Cię dotyczy?” / „Zapytaj przed wizytą – omówimy to spokojnie na konsultacji.”
- [ ] **Time to the final effect** (`finalEffectTime` in `data/treatments.ts`, short form such as "4-5 tyg."): filled only for lip modelling; the owner provides it for the other treatments (until then their "Po zabiegu" numbers row shows two items).
- [ ] **New home hero footage** (today's `/video/hero-home.mp4` is a placeholder): replace the file and `public/images/heroes/home/video-poster.jpg` (its first frame, or a calm still from the same shoot; the loop should have no visible jump), run `npm run optimize-images`, tune `object-position` (`center 38%` on `.media` in `app/components/home-hero.module.css`) and re-check text contrast on the lightest frames.
- [ ] **Horizontal home hero footage for wide screens:** until it exists, landscape screens from 1024px show a CSS background with the cut-out figure (`desktop-cutout.webp`) instead of the vertical video. When it arrives, give `HomeHero` a `desktopVideo` played on `PHOTO_MEDIA` with its own poster, and remove the CSS background, the figure and the wide-screen shade (or keep the figure as a still for reduced motion). Also replace the vertical video with 1080×1920 (an upright iPad shows today's 720p softly).

- [ ] **"Moje prace" on the home page, 4 more photos** (`homeShowcaseItems` in `components/gallery-grid/gallery-items.ts`): the owner picks them; for now brows 09 and 10, lip modelling 02 and permanent lips 03.

## Decisions needed

- [ ] **Legal texts after Booksy** (owner/lawyer): `data/legal-content.ts` says visits are booked by phone, e-mail or social media and confirmed by the salon, and the privacy policy lists data recipients (Meta). Check whether online booking through Booksy needs to be added.
- [ ] **New cookie banner texts** (owner/lawyer): approve `shortDescription` ("Pliki cookie są niezbędne do działania strony. Za Twoją zgodą używamy ich też do statystyk (Google Analytics) i wczytujemy zdjęcia autorów opinii z Google.") and the "Tylko niezbędne" button label (`rejectShortLabel`) in `data/cookie-consent.ts`.
- [ ] **"Najczęściej wybierane" and "Poznaj też" on `/zabiegi`** (owner): approve the labels above the featured and the other treatments (new copy from the redesign, `app/zabiegi/page.tsx`) and the choice of the three featured treatments (`featuredTreatmentSlugs` in `data/treatments.ts`).
- [ ] **Google map on `/kontakt` without consent** (owner/lawyer): the map now loads with the page for everyone (owner decision, 10 Dec 2026), so Google gets the IP and may set cookies before any consent. Check the new privacy policy paragraph ("Na stronie Kontakt pokazujemy osadzoną mapę Google Maps…", `data/legal-content.ts`), its basis (legitimate interest, art. 6 ust. 1 lit. f RODO) and whether Google's cookies without consent are acceptable under the Polish telecom law; also whether the terms section "Treści z Google Maps" (it names only the reviews section) should mention the map.

## Spacing audit follow-ups

From [the spacing audit](design/spacing-audit/REPORT.md) (11 Dec 2026); IDs refer to its findings table.

- [ ] **Decisions first** (each has a recommendation in the report):
  - S2 breadcrumb top padding: 1rem below 640px only, 2.5 / 3.5rem from 640 / 1024; then drop the article override, fix the `globals.css` comment and the guide's table row.
  - S3 filter row: filter → content ≈34 on both filters; heading → filter ≈33 everywhere, ideally by moving the item metrics into `.filter-row`.
  - S5 card image → text: 1.25rem in `TreatmentCard` as in `BlogCard`.
  - S14 `/o-mnie` hero desktop padding: 3.5rem, or a guide line for the tighter hero.
  - S16 legal pages: h1 inside `.section-heading`; `p + p` 1rem or a documented 0.75rem.
  - S21 footer touch targets: raise to 44px or document the exception.
  - S22 card grid gaps (PostGrid's 1.5 / 2rem everywhere) and S23 text → button group (2rem).
  - Treatment description on phones: voucher rule on its h2, or "no rule, it continues the hero" in the guide.
- [ ] **CSS bugs:** S18 `CarouselMoreCard minimal` line width (specificity), S11 dead `GoogleReviews` declarations, S19 `row-gap: 0` on the `BlogCard` subgrid, S17 phone hero facts row (40 below instead of 24).
- [ ] **Touch targets without visible change (S21):** mobile menu links `min-height: 2.75rem` with list gap 0; desktop nav vertical padding up to 44px.
- [ ] **Same role, one value:** S9 Visit heading → steps (36 below 1024), S10 h2 → paragraph overrides (20 → 16).
- [ ] **No visual change:** S12 literal gutters → `var(--section-gutter)`, S13 `AddressSection` → `.section-shell`, S20 dead CSS (separate commit), S24 off-scale values (round where it moves ≤2px).
- [ ] **Guide updates:** `AboutMe wide` 6.5rem from 1024 (S15), drop the reviews hairline mention, FAQ answer indent.
- [ ] **S25** `/galeria` doubled separator (hairline + voucher rule): even out or drop the hairline.
- [ ] **Treatment hero at 640px:** the button group wraps into two ragged buttons and the breadcrumbs wrap; check and fix.

## Checks needing a real device

- [ ] **Home page on Windows (scrollbar that takes up width):** the "Moje prace" photos and the About photo break out with `100vw`; check there is no horizontal scrollbar (macOS overlay scrollbars hide the problem).

- [ ] **`/zabiegi` on a small tablet (640–767px):** three card columns are ~180px wide there; the titles are hyphenated and the price and "Zobacz zabieg" wrap to two lines. Check that it reads well on a real device; if not, consider 2 columns until ~768px (needs a breakpoint exception) or a smaller card title on tablet.
- [ ] **`/kontakt` map on a phone:** the live map fills the width under the header; check on iPhone Safari and Android Chrome that a swipe over it still scrolls the page (Google's embed asks for two fingers) and that the card below gives enough room to scroll past it.
- [ ] **Full-screen home hero on iPhone Safari** (device or simulator): no jump when the address bar collapses (`100svh`), the header over the video and the switch to the light header while scrolling.
- [ ] **Lighthouse mobile on `/`:** the LCP element is still the video poster and not slower than before the full-screen hero.
- [ ] **Lighthouse desktop on `/`:** the LCP element is the cut-out figure and not slower than the old poster.

## Launch day (Vercel)

- [ ] `CONTENT_TOKEN` (Production and Preview) is set and the content repository's `VERCEL_DEPLOY_HOOK_URL` points at this project; the token expires a year after creation, so keep a calendar reminder to replace it.
- [ ] Environment variables for **Production only**, never Preview (template: `.env.example`): `NEXT_PUBLIC_SITE_URL=https://warylakesthe.pl`, `ALLOW_INDEXING=true`, `NEXT_PUBLIC_GA_ID`. Remove `GOOGLE_REVIEWS_MOCK` (it is ignored once indexing is on, but should not linger).
- [ ] Redirect the `vercel.app` domain and `www`/non-`www` to the canonical domain.
- [ ] Google Search Console: verify the domain and submit `/sitemap.xml`.
- [ ] [Rich Results Test](https://search.google.com/test/rich-results) on `/`, one treatment and one blog post.
- [ ] Facebook Sharing Debugger on a few links (Open Graph images).
- [ ] Google Analytics: accept cookies and check **Realtime**.

## After launch

- [ ] **Google Business Profile:** finish the address verification. The name must be exactly "Wiktoria Warylak Esthe" (`siteConfig.businessName`), address and phone identical to the site and the JSON-LD; no keywords in the name.
- [ ] **Google reviews** (code is done, the section is hidden until `GOOGLE_PLACE_ID` is set):
  - Owner collects reviews with the "Poproś o opinie" link/QR from all clients, with no reward; turn the section on at 3+ reviews with text.
  - Google Cloud: project with billing, enable Places API (New), API key restricted to it, quota "Place Details requests per day" = 30, budget alert at 10 PLN, find the place ID.
  - Vercel **Production only**: `GOOGLE_PLACES_API_KEY`, `GOOGLE_PLACE_ID`; redeploy.
  - On launch day: bump `legalLastUpdated` in `data/legal-content.ts`, have a lawyer check the privacy policy and terms wording, add `https://warylakesthe.pl` to the Business Profile.
- [ ] **Home page end:** the home page ends with the blog section and the footer, with the booking band mid-page. Compare `booking_click` from `booking-cta` and `footer` in GA; move or repeat the band only if few bookings come from the end of the page.
- [ ] **Booking button in the header** (review 3, F10, deferred by Adam on 11 Dec 2026): the header has no booking button; decide after launch, with the `booking_click` data, whether to add one.
- [ ] **Search Console:** watch CTR and queries per page and adjust titles and descriptions.
- [ ] **Blog:** add `updatedDate` on significant edits; consider an author box with qualifications (E-E-A-T for aesthetic medicine).

## Optional

- **Home carousel treatment order:** the 4th card (shown only in the carousel, below 1024px) is `treatments[3]` (today "Mezoterapia igłowa i mikroigłowa"). Ask the client whether a hand-picked list is wanted instead.
- **Blog covers:** the 3 newest posts reuse photos already shown on the home page ("O mnie" portrait, brow and lip treatment covers). The owner will replace them; no code change needed.

- Tests and CI (none today).
- Video: an AV1/WebM `<source>` before the MP4; a landscape desktop video (720 px stretched to full width is soft).
- Blurred placeholders for the treatment and blog heroes (needs a build-time `blurDataURL` generator with `sharp` for path-based images).
- When the gallery grows: pass gallery data from the server instead of bundling all `galleryItems` into `GalleryGrid` (same for the `Visit` carousel).
- `@next/mdx` instead of `next-mdx-remote` (one dependency less).
