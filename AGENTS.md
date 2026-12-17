<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# WW-ESTHE

Polish beauty and aesthetic services landing page: visual, responsive, mobile-first, clear CTAs. Keep implementations simple, maintainable and consistent with the existing design.

Stack: Next.js 16 (App Router), React 19, TypeScript, CSS Modules, lucide-react. Add no new libraries unless the existing stack clearly cannot solve the problem. Verify Next.js APIs against `node_modules/next/dist/docs/` before using them.

## Structure

- `app/` — routes, layouts, global styles, route-local components
- `components/` — components shared across routes
- `data/` — static content and structured data
- `content/blog/` — generated, not in git: blog posts copied from the private `ww-esthe-content` repo by `npm run content:pull`. Edit posts in that repo, never here.
- `hooks/` — custom React hooks shared across components (`use-<name>.ts`)
- `public/` — static assets

- Components used by one route live in `app/<route>/components/`. If one becomes shared, move it to top-level `components/` and update imports.
- Don't add top-level directories for functionality that already has a home.
- Keep page composition separate from reusable components. Pages compose sections and pass data; no large markup or content blobs in `app/page.tsx`.

## Architecture

- Server Components by default. Add `"use client"` only for state, event handlers, browser APIs, effects or client-only libraries. Extract the interactive part into a small Client Component instead of converting a whole tree.
- Prefer small, focused components, named arrow functions, and implicit returns when JSX can be returned directly.
- Reuse or extend existing components before creating new ones. Don't abstract for its own sake; follow the existing level of componentization.
- Don't fetch static content on the client; no client state/effects unless needed.

## Data and content

- Services, FAQs, testimonials, process steps, navigation, gallery items etc. belong in `data/`, not duplicated in components.
- Components render data. When adding items to an existing collection, follow its existing structure.
- Before writing or editing any copy visitors read, use the `write-site-copy` skill (brand, voice, rules for treatment and medical content).

## TypeScript

- Explicit, useful types for props and structured data; no `any` without strong reason.
- List required props before optional props, both in the type and in the destructuring list.
- Prefer inference, union types for finite variants, and avoid type assertions.

## Styling

- **Before changing any UI, read [docs/style-guide.md](docs/style-guide.md)**: tokens, typography, layout and shared patterns. For mockups and building pages from them use the `design-mockup` skill.
- CSS Modules, `app/globals.css` and the existing design system only: no CSS-in-JS, styled-components, utility frameworks (Tailwind included) or second design system.
- Reuse existing colors, spacing, font sizes, radii, shadows and CSS variables before adding new values.
- In stylesheets and CSS Modules use native CSS nesting (descendant, pseudo, state and breakpoint rules under the owning selector).
- Don't redesign unrelated sections.

## Responsive design

- Mobile-first: base styles for mobile, then `min-width` queries. No `max-width` queries.
- Only these breakpoints: base (<640px), tablet `min-width: 640px`, desktop `min-width: 1024px`. No other values (768px, 900px, ...). The only exceptions: the site header's desktop nav at `min-width: 800px` (all nav links fit in one row only from that width) and the home hero's `(orientation: landscape) and (min-width: 1024px)` query.
- Every UI change must work on mobile, tablet, desktop and large desktop. Consider narrow widths, long text, image aspect ratios, button wrapping, navigation, section spacing, touch targets.
- Avoid hard-coded dimensions that cause horizontal scroll or clipping.

## Images and icons

- Prefer Next.js image handling. Preserve aspect ratio, use proper object-fit/position, meaningful alt text (empty alt for decorative).
- Don't replace existing assets with placeholders. Don't add remote image hosts without checking the Next.js config.
- After any photo is added or replaced in `public/images`, run `npm run optimize-images` and check its output (it strips GPS/EXIF, converts to sRGB, re-encodes only sources that need it).
- Icons: lucide-react only, preferred over hand-drawn SVG. Decorative when adjacent text conveys the same info.
- Every icon gets `className="icon"` (defined in `app/globals.css`); no `size`/`strokeWidth` props and no per-component icon sizing. For a different size set `--icon-size` on a parent. Brand logos (lucide has none) live in `components/icons/` as filled glyphs with the `-2 -2 28 28` viewBox so they match lucide's padding.

## Accessibility and navigation

- Semantic HTML, proper heading hierarchy, `button` for actions, `a`/Next.js `Link` for navigation. No clickable `div`s.
- Keyboard accessible; keep visible focus states (or equivalent).
- Internal navigation via `Link`, external via normal links. No JS click handlers where a link works. Keep navigation structure and styling consistent.

## Animations and performance

- Prefer CSS transitions; no animation libraries for simple transitions. Avoid excess motion on mobile and respect `prefers-reduced-motion`.
- Prefer Server Components, optimized images, minimal client JS.

## SEO

- Page metadata via `createPageMetadata` from `data/page-metadata.ts`. Every indexable page needs its own title, description and canonical path. Don't set `alternates.canonical` in the root layout.
- `robots` and `openGraph` are overwritten, not merged, by the last segment defining them. Omit the key rather than setting it to `undefined`.
- JSON-LD: helpers in `data/structured-data.ts`, rendered with `JsonLd` from `components/json-ld.tsx`.
- Indexing is controlled by `siteConfig.allowIndexing` (`ALLOW_INDEXING=true`). Don't bypass it with per-page `robots`.
- Exactly one `<h1>` per page. Write content for real users first.
- One business name everywhere: `siteConfig.businessName`, identical to the Google Business Profile.
- Titles: at most 60 characters with a local phrase, no business-name suffix, no `title.template`.
- No `aggregateRating`/`Review` markup from Google reviews (Google forbids ratings taken from another site) and no `FAQPage`.
- LCP images (heroes, featured post, logo) use `preload` and `fetchPriority="high"`, never `loading="lazy"`.

## Privacy and third-party terms

This repository is public and the site handles consent, so these are hard limits:

- Blog posts and their images live only in the private `ww-esthe-content` repository, never here (file names would reveal scheduled topics, and the stock covers may not be redistributed).
- Google reviews: Google Maps Platform terms forbid storing or caching them. No fetch in a Server Component, no `revalidate`/ISR, no `next/image` for author photos; author photos load only after consent.
- The Google map on `/kontakt` must keep Google's attribution visible; nothing may overlap it.
- Google Analytics and other optional third-party content load only after the matching cookie consent.
- Never commit client data, private business data or anything from the private project notes.

## Code style and making changes

- Follow existing repo style; readable over clever. Avoid deep JSX nesting, huge components, duplicated markup, magic numbers, needless helpers.
- Comments only to explain non-obvious "why".
- Inspect existing implementation first; make the smallest coherent change. Don't refactor unrelated code, rename/move files unnecessarily, or rewrite working code out of preference.
- Don't add dependencies when Next.js, React, plain CSS, lucide-react or a small local utility suffices.

## Documentation

- Where things live: this file holds rules for every task; [docs/style-guide.md](docs/style-guide.md) the shared design system; `.claude/skills/` procedures loaded only when a task needs them; `README.md` is for people (setup, scripts, environment).
- Update docs only when you add or change a convention, a token, a global class or a shared component. A page-specific value lives in that page's CSS module, not in the guide.
- Don't record work history in the repository: no dates, mockup names, "client decision" notes or rejected variants. Explain a non-obvious "why" in a short comment next to the code.
- Open items and project status are tracked outside the repository. List open items in your summary instead of writing them to a file.
- All documentation is written in English. Polish stays only for quoted site copy (button labels, headings, alt texts, page names), because that is the real UI text.

## Validation

- Lint runs automatically after every edit (hook). For changes affecting production build run npm run build.
- Fix lint/build/TypeScript errors rather than leaving them, unless the user asks for an incomplete implementation.
