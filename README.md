 # WW-ESTHE

Website of **Wiktoria Warylak Esthe** – a beauty and aesthetic medicine studio in Szczecin, Poland (permanent makeup, lip modelling, microneedling and more). The site is in Polish and is built as a visual, mobile-first marketing site with a blog.

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router) and React 19
- TypeScript
- Tailwind CSS 4 plus CSS Modules
- [Lucide](https://lucide.dev) icons
- Blog articles written in MDX (`gray-matter` + `next-mdx-remote`)

> Next.js 16 differs from older versions. Before using or changing a Next.js API, read the matching guide in `node_modules/next/dist/docs/` (see [AGENTS.md](AGENTS.md)).

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script               | Description                                                             |
| -------------------- | ----------------------------------------------------------------------- |
| `npm run dev`        | Development server                                                      |
| `npm run build`      | Production build                                                        |
| `npm run start`      | Serve the production build                                              |
| `npm run local-demo` | Serve the production build on all interfaces (e.g. to test on a phone)  |
| `npm run lint`       | ESLint (run it after meaningful changes, together with `npm run build`) |
| `npm run optimize-images` | Prepares new or replaced photos in `public/images` for the web (size, quality, sRGB, no EXIF/GPS); safe to run again |

## Project structure

| Path          | Contents                                                                                  |
| ------------- | ----------------------------------------------------------------------------------------- |
| `app/`        | Routes, root layout, global styles and route-local components (`app/<route>/components/`) |
| `components/` | Components shared across routes (header, footer, hero, gallery, FAQ, cookie consent, …)   |
| `data/`       | Static content and structured data (see below)                                            |
| `content/`    | Blog articles as `.mdx` files                                                             |
| `public/`     | Images (`images/`) and videos (`video/`)                                                  |
| `docs/`       | Project documentation: [to do before launch](docs/todo.md), [key decisions](docs/decisions.md), [style guide](docs/style-guide.md), [adding content](docs/content-guide.md) |

Routes: `/`, `/zabiegi` and `/zabiegi/[slug]`, `/o-mnie`, `/galeria`, `/cennik`, `/kontakt`, `/blog`, `/blog/[slug]`, `/blog/kategoria/[category]`, `/regulamin`, `/polityka-prywatnosci`.

## Editing content

- **Business details** (name, phone, address, opening hours, social links, booking URL): `data/site-config.ts`
- **Treatments** (descriptions, facts, FAQ, cover images): `data/treatments.ts`, with extra photos in `data/treatment-showcase.ts`
- **FAQ, legal texts**: `data/faq.ts`, `data/legal-content.ts`
- **Gallery**: add images to `public/images/gallery/<category>/` and register them in `components/gallery-grid/gallery-items.ts`
- **Blog**: add a `content/blog/<slug>.mdx` file. The file name becomes the URL slug. Front matter:

  ```yaml
  ---
  title: "Article title"
  description: "Short summary used on cards and in search results."
  date: 2026-10-18
  category: "Aktualności" # must match a label in blogCategories (data/blog.ts)
  coverImage: "/images/heroes/home/desktop.jpg"
  coverImageAlt: "Describe the image"
  featured: false
  author: "Wiktoria Warylak"
  tags:
    - konsultacja
  # optional: seoTitle, seoDescription
  ---
  ```

  New categories are added to `blogCategories` in `data/blog.ts`. The build fails with a clear message if the front matter is invalid.

- **Open Graph images**: every cover used as a link preview has a 1200×630 crop at the same path under `public/images/og/`. Step-by-step instructions for new treatments and articles: [docs/content-guide.md](docs/content-guide.md).

## Conventions

The full guidelines live in [AGENTS.md](AGENTS.md) (also loaded through `CLAUDE.md`). In short:

- Server Components by default; `"use client"` only for small interactive parts.
- Static content in `data/`, shared components in `components/`, route-only components next to the route.
- Mobile-first CSS with only two breakpoints: `640px` (tablet) and `1024px` (desktop). No `max-width` media queries.
- Page metadata is created with `createPageMetadata` (`data/page-metadata.ts`); JSON-LD with the helpers in `data/structured-data.ts`.

## Environment variables

| Variable               | Default                       | Purpose                                                                          |
| ---------------------- | ----------------------------- | -------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | `https://ww-esthe.vercel.app` | Base URL for canonical links, Open Graph, the sitemap and structured data        |
| `ALLOW_INDEXING`       | unset (indexing blocked)      | Set to `true` to let search engines crawl and index the site (see the checklist) |
| `NEXT_PUBLIC_GA_ID`    | unset (no analytics)          | Google Analytics 4 measurement ID (`G-…`). Set it for **Production** only; GA loads only after the visitor accepts analytics cookies |
| `GOOGLE_PLACES_API_KEY` | unset (no reviews section) | Server-only Places API (New) key for the Google reviews section. **Production** only |
| `GOOGLE_PLACE_ID`      | unset (no reviews section)    | Place ID of the Google Business Profile (`ChIJ…`). Setting it turns the section on at the next build. **Production** only |
| `GOOGLE_REVIEWS_MOCK`  | unset (real reviews)          | `true` shows the reviews section with obviously fake data, without calling Google. Ignored once `ALLOW_INDEXING=true`; pre-launch only |

Until `ALLOW_INDEXING=true`, every deployment serves `Disallow: /` in `robots.txt` and `noindex, nofollow` on all pages.

## Analytics

Google Analytics 4 is loaded by `components/analytics/google-analytics.tsx`, and only when `NEXT_PUBLIC_GA_ID` is set **and** the visitor has accepted analytics cookies in the consent banner. Withdrawing consent (footer link "Ustawienia cookies") stops tracking and removes the `_ga` cookies.

Page views, including client-side navigation, come from GA's enhanced measurement. Clicks on contact links are sent as custom events by a single click listener, based on the link's `href` (`components/analytics/link-click-event.ts`), so new buttons are tracked automatically as long as they use the URLs from `data/site-config.ts`:

| Event              | Link                                  | Parameters                              |
| ------------------ | ------------------------------------- | --------------------------------------- |
| `booking_click`    | `bookingUrl`, Booksy ("Zarezerwuj wizytę") | `method`, `link_location`, `link_text`  |
| `phone_click`      | `tel:`                                | `link_location`, `link_text`            |
| `contact_click`    | `messageUrl` (Instagram DM), e-mail, WhatsApp, Messenger | `method`, `link_location`, `link_text`  |
| `social_click`     | Instagram, Facebook profile           | `network`, `link_location`, `link_text` |
| `directions_click` | Google Maps                           | `link_location`, `link_text`            |
| `reviews_click`    | "Zobacz wszystkie opinie", "Wystaw opinię" (links with `data-reviews-action`) | `action` (`all_reviews`, `write_review`), `link_location`, `link_text` |

`link_location` is `header`, `footer` or `content`; add `data-analytics-location="…"` to any wrapper to label a section more precisely. To test locally, put `NEXT_PUBLIC_GA_ID=G-…` in `.env.local`, accept cookies and watch **Realtime** in Google Analytics.

## Deployment

The site is deployed on [Vercel](https://vercel.com); every build of the `master` branch is published at https://ww-esthe.vercel.app.

Everything left before and right after the production launch (owner content, decisions, launch-day steps): [docs/todo.md](docs/todo.md).
