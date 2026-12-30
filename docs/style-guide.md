# WW-ESTHE style guide

The shared design system: tokens, global classes and patterns used on more than one page. Read it before changing any UI. Values live in `app/globals.css`; page-specific layouts and their exceptions live in that page's CSS Module, not here. When this file and the code disagree, the code wins.

- Code rules (architecture, accessibility, SEO, documentation) live in [AGENTS.md](../AGENTS.md). Mockup rules are in the `design-mockup` skill.
- Every value below is a **token or a class to reuse**, not a number to copy. If a design needs something that is not here, pick the nearest existing value; add a new token only when nothing fits, and add it here in the same change.

## 1. Character

Calm, warm-neutral, editorial. A small studio, not a clinic and not a fashion brand.

- **Photography carries the colour.** The UI itself is almost monochrome: off-white background, near-black text, one warm brown accent.
- **Flat and square.** No rounded corners, no cards with shadows, no gradients on UI elements. Structure comes from 1px hairlines (`--line`), whitespace and tinted bands.
- **Circles are the only rounded shape**: numbered steps, icon badges, the before/after slider handle.
- **Typography does the hierarchy**: light uppercase Montserrat headings; quiet Geist body text; small uppercase labels.
- **Restrained motion**: colour changes and slow image zooms on hover, nothing that bounces or slides in on scroll.
- Copy is Polish, addressed to the reader in the second person singular, capitalised `Ty/Cię/Ciebie`.

## 2. Colour

All colours are CSS variables in `:root` of `app/globals.css`.

| Token | Value | Use | Contrast on `--background` |
| --- | --- | --- | --- |
| `--background` | `#f3f3f1` | Page background, header, menu panel | — |
| `--section-tint` | `#d5cdc2` | Tinted bands (`.section-tinted`; the gift-voucher colour), image placeholders | — |
| `--surface` | `#ffffff` | White band (`.section-surface`), text on a hovered secondary button, cookie banner, photo tile backgrounds | — |
| `--foreground` | `#202020` | Headings, primary text, links at rest | 14.7 : 1 |
| `--accent` | `#444444` | Eyebrows, lead paragraphs, article body | 8.8 : 1 |
| `--muted` | `#666666` | Body paragraphs (global `p`), meta lines, inactive filters | 5.2 : 1 (4.75 on tint) |
| `--line` | `#d6d6d2` | All hairlines and 1px borders, image loading background | decorative |
| `--beige` | `#76614d` | The accent: primary and secondary buttons, button links, link hover/active, focus outline, header bottom border, small category labels, icons in circles, list markers | 5.3 : 1 |
| `--brown` | `#665444` | Dark brown surfaces: footer background, filled step circles, primary button hover (via `--button-primary-hover`) | 6.5 : 1 |
| `--text` | `#f7f4ef` | Text on the `--brown` footer | 6.6 : 1 on footer |
| `--footer-heading` | `#fffdf9` | Footer headings, footer link hover and focus, text on the primary button | 5.8 : 1 on `--beige` |

Inside `.section-tinted` `--muted` is redefined as `--accent`, `--line` becomes a 14% `--foreground` mix, and eyebrows, link hover, `.button-secondary` and `.button-link` use `--brown`: `--muted` and `--beige` fail 4.5 : 1 as small text on the tint. `--beige` stays fine there for icons, borders and the focus ring (3 : 1). Put no other `--beige` text on the tint; use `--brown`.

Rules:
- `--beige` is the **only** accent. Don't introduce a second accent colour (no gold, pink, green).
- Text colour on light backgrounds is one of `--foreground`, `--accent`, `--muted` or `--beige`. Nothing else.
- Darken photos with the overlay brown, never with pure black.
- Pure `#fff` / `#000` only inside the full-screen image viewer and the before/after slider, and as `mask-image` stops.
- Colours without a token are listed in §10; the home hero's own shades stay in that hero.

## 3. Typography

Two families, both loaded in `app/layout.tsx`: **Geist** (`--font-geist-sans`) for body text and UI, fallback Arial; **Montserrat** 300 (`--font-display`, normal only, no italic) for `h1`–`h3`, set globally in uppercase with `0.04em` letter-spacing and line height `1.15`. Write heading text in normal sentence case; uppercase is CSS only. Geist weights: 400 body, 500 emphasis, 700 only for small uppercase labels and buttons. Italic is not used anywhere.

**Which typeface:** Montserrat uppercase for short names: page and section titles, treatment, card, step and value titles. Geist in sentence case, through the `.heading-text` class, for titles that are a sentence or question meant to be read (blog titles and cards, most content headings on treatment pages), headings inside long documents (articles, legal pages) and small labels and UI chrome.

Two extra fonts, each loaded only by the components that use it, never in the root layout: **Cormorant Garamond** 500 (`--font-serif`, `components/serif-font.ts`) for stat numbers (`AboutStats`, `TreatmentFacts`: `--beige`, `--heading-1-size`, `lining-nums` where the numbers contain a "1"), and Montserrat 400 for the contact channels on `/kontakt`. Don't use either elsewhere.

### Scale

| Role | Size | Line height | Other | Where |
| --- | --- | --- | --- | --- |
| Display (hero `h1`) | `--heading-display-size` (32 → 48px) | 1.15 | — | `/o-mnie` hero |
| `h1` | `--heading-1-size` (28 → 40px, down to 25px below 360px) | 1.15 | Montserrat 300, uppercase | Page titles; large quotes |
| `h2` | `--heading-2-size` (24 → 32px) | 1.15 | Montserrat 300, uppercase | Section titles |
| Card title | `--heading-card-size` (18 → 24px) | 1.15 | Same value as `h3`; the roles stay distinct | Treatment cards, group headings in lists |
| `h3` | `--heading-3-size` (18 → 24px) | 1.15 | Montserrat 300, uppercase | Step titles, fact columns, sub-headings |
| Item title | `--heading-4-size` (16 → 18px) | 1.15 | Montserrat 300, uppercase | Names of items under an `h3`-sized heading or in a dense row (trainings on `/o-mnie`) |
| Lead | `1.05rem` | 1.6 | `--accent` | First paragraph under a hero or quote heading |
| Body | `1rem` | 1.6 | `--muted` (global `p`) | All paragraphs |
| Article body | `1.0625rem` | 1.8 | `--accent`, measure `42rem` | Blog posts |
| Small / meta | `0.85–0.95rem` | 1.5 | `--muted` | Prices, dates, card meta, captions |
| Label | `0.75rem` | — | uppercase, `0.08em` (or `0.14em`), `--beige` or `--accent` | Category over a card, eyebrow |
| Button / text link | `0.75rem` | — | 700, uppercase, `0.08em` | `.button`, `.text-link` |

All heading sizes are fluid `clamp()` tokens; never write a new `clamp()` or a fixed `rem` size for a heading. The size follows the role, not the page. Line height may be adjusted locally for long multi-line titles (not below `1.1` for Montserrat); the size may not. The one exception to the scale is the home hero `h1`; don't reuse it.

### Text rules
- **Eyebrow** (`.eyebrow`): a short Label line above a section heading (`0.75rem`, uppercase, `0.14em`, `--beige`). Use one only where the heading alone does not say what the section is (a claim as heading, a brand line, a bare category name, an error code); never a label that repeats the heading.
- **Voucher rule** (from the client's gift voucher and business card): a horizontal line `1.5rem` long, 1px, square ends, in `currentColor`. It appears automatically under an eyebrow followed by an `h1`/`h2`, and above the heading of a `.section-heading` without an eyebrow. Elsewhere use the global `.rule-above` / `.rule-below` classes instead of drawing it in a module; to centre it set `--rule-inline: auto` next to `text-align: center`. Small labels get no line.
- **Balanced headings**: `h1` and `h2` have `text-wrap: balance`.
- **Full stop in headings**: only when the heading is a full sentence or a claim ("Estetyka poparta wiedzą medyczną.", "Poznajmy się bliżej."). Names of pages, sections and items get none ("Zabiegi", "Wiedza o pięknie").
- **Full stop in lists**: items that are full sentences or instructions end with one (preparation, aftercare); items that are bare names or phrases do not (symptoms, contraindications). Every item starts with a capital letter, and one list never mixes the two forms.
- **Readable measure**: headings in `.section-heading` max `38rem`; paragraphs about `28–42rem`; article body `42rem`. Long headings may be capped in `ch`.
- **Justified text** (client request): only long running text, through the global `.text-justified` class on the wrapper (never on the global `p`). It justifies `p` descendants on mobile and desktop but not on tablet, where columns are too narrow. There is no automatic hyphenation (`hyphens: auto` looks poor in Polish), so keep justified blocks long and wide. Lists, headings, cards, the blog, legal pages, FAQ answers, hero descriptions and centred text are never justified.
- Numbers in tables of hours or prices use `font-variant-numeric: tabular-nums`.
- **One-letter words**: "a, i, o, u, w, z" never end a line. Page copy lives in `data/` (e.g. `data/home.ts`, `data/about.ts`) and passes through `withNbsp()` from `data/typography.ts`, which adds a non-breaking space after them, so components stay unaware of it; use `nbsp()` for a single string.
- **Dashes**: an en dash (–) without spaces in ranges ("2–3 godziny", "350–600 zł", "09:00–18:00", "poniedziałek–piątek") and with spaces as a dash in a sentence ("zabieg – bez bólu"). Never a hyphen or an em dash for either; a hyphen only joins words ("biało-czerwony").

## 4. Layout

### Container and sections
Every section uses the global classes; don't recreate them in modules.

| Class | What it does |
| --- | --- |
| `.section-shell` | Content column `max-width: var(--content-max-width)` (1180px), centred. Padding `2.5rem var(--section-gutter)`, `3.5rem` top and bottom from 1024px. Top padding `1rem` below 640px when the section starts with breadcrumbs. |
| `.section-tinted` | Full-width `--section-tint` band; content stays aligned to the content column. Combine with `.section-shell`. |
| `.section-surface` | Full-width white band, same column logic, no colour overrides. Sets `--section-background` for children that mask a line with the band colour. At most one per page, for a process or steps section. |
| `.section-heading` | Section header: eyebrow, `h2`, optional description. `max-width: 38rem`, `margin-bottom: 2.25rem`. |
| `.section-heading-row` | Heading and an action side by side from 640px; on mobile the action moves below the section content. Rendered by `PageSection` when `action` is passed. |

- Prefer `PageSection` (`components/page-section.tsx`) for a standard section: it renders `.section-shell`, the header, the eyebrow, the heading and `aria-labelledby`.
- `--section-gutter` (`1.25rem`, `2rem` from 640px) is the single source of the side gutter. Anything that lines up with the content column outside `.section-shell` uses `--content-max-width`, never a literal `1180px`. Inset to the column with `max(var(--section-gutter), calc((100% - var(--content-max-width)) / 2 + var(--section-gutter)))`.
- **Section rhythm**: sections sit directly on top of each other with their own padding. Alternate plain and tinted bands to separate topics; between two plain sections the voucher rule above the heading separates them, no hairline. Hairlines stay for lists, fact columns and frames.
- Typical page: hero → content sections → `FaqSection` and/or `BookingCta` (tinted) → footer. `FaqSection` is plain by default; pass `className="section-tinted"` only where no tinted band follows it (`/kontakt`), never directly above `BookingCta` (treatment pages). `BookingCta` can stand wherever a booking prompt fits; usually it closes the page. The section directly before it gets `2rem` more bottom padding from 640px (rule in `booking-cta.module.css`), so the space on both sides of the band edge matches; a section's last element must not add its own bottom margin.
- Full-bleed content breaks out of the column with `width: 100vw; margin-left: 50%; transform: translateX(-50%)`.

### Breakpoints and columns
Only `min-width: 640px` (tablet) and `min-width: 1024px` (desktop). Exceptions are listed in AGENTS.md.

| | Mobile < 640 | Tablet ≥ 640 | Desktop ≥ 1024 |
| --- | --- | --- | --- |
| Side gutter (`--section-gutter`) | `1.25rem` | `2rem` | `2rem` (content max `--content-max-width`) |
| Typical card grid | 1 column (or a carousel) | 2–3 columns | 3 columns |
| Photo grid | 2–3 columns, gap `0.15–0.25rem` | 4 columns, gap `0.5rem` | 4 columns |
| Two-part section (text + media/list) | stacked | stacked or 2 equal columns | 2 columns: `2fr 3fr`, `1fr 1fr` or `4fr 6fr`, column gap `4rem` |

Use `minmax(0, 1fr)` in grid tracks and `min-width: 0` on flex/grid text children so long Polish words don't overflow. Where a block only changes position across breakpoints, use grid areas and keep one DOM element.

### Spacing
`rem` values on a loose 0.25rem grid. Reuse these steps:

| Step | Typical use |
| --- | --- |
| `0.25–0.5rem` | Label to title, icon to text, photo grid gaps |
| `0.75rem` | Button groups, small list gaps |
| `1rem` | Between paragraphs, `h2` bottom margin, card inner gaps |
| `1.25–1.5rem` | Card grid gaps, list item padding, `h1` bottom margin |
| `2–2.5rem` | Column gaps on tablet, section padding below 1024px, heading → content on mobile |
| `3–4rem` | Desktop section padding (`3.5rem`), column gaps on desktop, large separations inside a section |

## 5. Lines, shapes and depth

- **Hairlines**: `1px solid var(--line)`. For list separators, dividing a section from the one above (inset to the content column), vertical dividers in fact columns (`border-left` + `padding-left: 1.25rem`) and frames around images and the map.
- **Header**: `1px` `--beige` bottom border. Two states, shown or fully hidden, never in between: scrolling down slides it up and leaves the border as a `2px` bar at the top; any scroll up brings it back. Over the home hero it is transparent with a white logo (`SiteHeaderShell`, `data-header-overlay`).
- **Radius**: `0` for photos, cards and sections. Controls (buttons) use `--radius-control` (3px). `50%` only for circles.
- **Circles**: 1px border, content centred. Numbered steps with a `--beige` (or `--brown`) border and the number in the same colour; a filled `--brown` circle marks the first step. Icon badges `3.5rem` (`4rem` desktop) with a `--line` border and a `--beige` icon.
- **Shadows**: essentially none. Allowed only on floating layers (open mobile menu, cookie banner, the `/kontakt` card over the map) and a very soft one on featured photos (`0 18px 38px rgba(32,32,32,.05–.08)`). Never on content cards.
- **Embossed monogram** (`Monogram`): the WW mark filled with the colour of its surface, shown only by two `drop-shadow`s. Decorative. Used only in `BookingCta` and the treatment carousel end card; don't add it elsewhere without a design.

## 6. Components and patterns

Reuse before building. If a pattern below fits, use it as is. Shared components: `PageSection`, `BookingCta`, `Carousel`, `Monogram`, `FaqSection`/`FaqItem`, `BookingButton`/`MessageButton`, `ChannelLinks`, `Breadcrumbs`, `CategoryFilter`, `PostGrid`/`BlogCard`/`PostMeta`, `TreatmentCard`, `GalleryGrid`/`GalleryPreview`, `AboutMe`, `AboutStats`, `Steps`, `Visit`, `GoogleReviews`, `LegalDocument`, `StatusPage`, `BackgroundVideo`, `CookieConsent`, `SiteHeader`, `SiteFooter`.

### Buttons and links
`.button` is only the shared base and always takes one level modifier. All levels share type (uppercase 0.75rem/700, `0.08em`), height (`padding: 0.8rem 1rem`), a 1px border and `--radius-control`. Labels are short Polish verbs ("Zarezerwuj wizytę", "Zapytaj o zabieg"). A button with a direct `.icon` child becomes an inline-flex row with a `1rem` icon.

| Level | Class | Look | When |
| --- | --- | --- | --- |
| 1. Primary | `.button .button-primary` | `--beige` fill, `--footer-heading` text; hover `--brown` | **Booking** (Booksy), the main choice in the cookie banner. At most one per screen. |
| 2. Secondary | `.button .button-secondary` | `--beige` border and text; hover fills `--beige` | **Alternative**: a question (Instagram) next to a primary button; other standalone secondary actions. |
| 3. Link | `.button .button-link` | `--beige` text, no border, underline on hover/focus | A text action next to a secondary button. |

Other link styles: `.text-link` (uppercase, centred block: "Zobacz więcej" under a grid), a plain `<a>` (navigation in content, lists of channels), `.interactive-underline` (text buttons: filters, tabs), `.inline-link` (a link inside a sentence, underlined at rest).

- Booking: always `BookingButton`, questions: always `MessageButton` (`components/cta-buttons.tsx`). They use `siteConfig.bookingUrl` and `siteConfig.messageUrl`, which keeps analytics working.
- Only a secondary button stands next to a primary one; never two primary buttons. A link never shares a row with buttons: it goes on its own line below.
- Every button group is wrapped in `.button-group`, primary first: a full-width column on mobile, a row from 640px; `.button-group-center` centres it. The module only adds context (`margin-top`, `grid-area`).
- Button widths from 640px: in a hero with two buttons they share the row equally (`flex: 1` on the buttons, set in the hero's module); everywhere else (`BookingCta`, sections) each button is as wide as its label.
- External links (`target="_blank"`) always use `rel="noopener noreferrer"`.
- The full list of channels appears only as `ChannelLinks` (`/kontakt`, including its FAQ, and the footer).
- Touch targets: at least `2.75rem` (44px) high. For a text link, reach it with vertical padding `calc((2.75rem - 1lh) / 2)` and take the extra space out of the container. `.text-link` already does this; to change its spacing in a module, subtract `--text-link-padding` from the margin.
- Plain links: inherit colour, no underline at rest; hover/focus/current → `--beige` + underline (`--link-underline-thickness`, `--link-underline-offset`).

**CTA icons**: the icon names the place the link opens, not the action.

| Link opens | Icon |
| --- | --- |
| Booksy (`siteConfig.bookingUrl`) | `BooksyIcon` |
| Instagram DM (`siteConfig.messageUrl`) | `InstagramIcon` |
| WhatsApp / Messenger | `WhatsAppIcon` / `MessengerIcon` |
| phone (`tel:`) / e-mail | lucide `Phone` / `Mail` |
| Google Maps (`mapsUrl`) | lucide `Navigation` (directions) / `MapPin` (address) |
| a page of this site | no icon |

Calendar and clock icons only mark dates and times (information, not links).

### Section header
Optional eyebrow → `h2` → optional description `p`; with no eyebrow the heading carries the voucher rule (§3). Left-aligned; centred only where the whole section is centred (`BookingCta`).

### Filters and category lists
One pattern: the global `.filter-row` driven by `useFilterRow` (`hooks/use-filter-row.ts`), for button filters (`CategoryFilter`) and link lists (blog categories). Text items in one row (`gap: 1.25rem`), `--muted` at rest, the active one `--beige` and underlined; no pills or backgrounds; each item `2.75rem` tall.
- Below 1024px: one line that never wraps and scrolls sideways (no snap, no arrows, hidden scrollbar), bleeding to the right screen edge, with a `3rem` fade on a side with hidden items. From 1024px: a plain row that may wrap.
- The heading directly above a row gets `margin-bottom: 1.5rem`. Don't add spacing to a row in a module except `margin-block`/`margin-bottom`, which keep its right bleed.

### Lists of items
- **Hairline list**: items separated by `border-top: 1px solid var(--line)`, last item also `border-bottom`; vertical padding `1–1.75rem`. Trainings, price rows.
- **FAQ**: native `<details>` via `FaqItem` / `FaqSection` with a rotating `▾`. Hairlines only between questions, all closed at first. `showContact` adds the contact channels; leave it out where `BookingCta` follows.
- **Numbered steps**: `Steps` (`components/steps/`), an `<ol>` with circles carrying the number (§5): vertical below 1024px, a horizontal timeline from 1024px, steps aligned with `subgrid`. Centred with a heading and a sentence (`Visit`); `align="start"` when each step holds a list (aftercare on treatment pages), with an `.eyebrow` title and the last line running to the content edge. The filled first circle means "you start here"; turn it off (`highlightFirst={false}`) when all steps weigh the same.
- **Grouped list**: a long list split under `.eyebrow` labels (`h4`), each group its own list (contraindications on treatment pages).
- **Meta line**: items separated by `·` in `--muted`, `0.85rem`. Blog `PostMeta` uses decorative `1rem` icons (`CalendarDays`, `Clock`) instead of the dot.

### Cards
No box, border or background: an image on top, text below, aligned to the image edge, `1.25rem` from the image (`TreatmentCard`, `BlogCard`). The one exception is the carousel end card.
- Image: fixed aspect ratio, `object-fit: cover`, hover zoom inside an `overflow: hidden` wrapper.
- Then a small uppercase category label in `--beige`, the title, 2–3 lines of `--muted` text, and a meta row pinned to the bottom (`margin-top: auto`) with a top hairline.
- Every card is one link wrapping image and text, never a separate image link and button. Text keeps its colours on hover; the image zooms and one element turns `--beige`.
- In a multi-column grid, make the card a subgrid (`grid-row: span <children>; grid-template-rows: subgrid`) so titles, text and meta line up when a title wraps. The parent grid has `row-gap: 0` and the space between rows comes from the cards' `margin-top`; every wrapper between card and content is a subgrid too and sets `row-gap: 0` (see `blog-card`, `post-grid`, `treatment-card`).

### Carousel
`Carousel` (`components/carousel/`) turns a row of cards into a horizontal scroller on small screens, for card rows on the home page and the featured trainings on `/o-mnie`; full lists on their own pages stay grids.
- Native horizontal scroll with `scroll-snap`; no arrows, dots, autoplay or looping (client: "light and premium"). The `counter` variant (reviews) is the exception: clickable segments, arrow keys and, from 1024px, arrow buttons.
- Item width `90%` of the column on mobile, `47%` from 640px; gap `1.25rem`; the track bleeds to the right screen edge. Items stretch to equal heights.
- Under the track a segmented 1px line, one segment per item: `--line`, the active one `--foreground`.
- `until="desktop"` (default): a carousel below 1024px, then the section's own grid (passed as `className`) takes over. `until="never"`: a carousel at every width.
- Its styles are in the `components` cascade layer, so a section class on the track always wins. Set the section's grid only from the breakpoint up.
- **End card** (`CarouselMoreCard`): the last item of a carousel, leading to the full list; it replaces the section header's link below 1024px.

### Imagery
- Always `next/image`. Photos are warm and natural; never add saturated colour filters.
- Common aspect ratios: `4 / 5` gallery and training media, `5 / 3` cards, `4 / 3` featured posts, `8 / 5` and `5 / 4` treatment detail, `3 / 2` article images. Reuse one before inventing a new ratio.
- Placeholder while loading: `--line` or `--section-tint`. Hero photos show a blurred version of themselves (import statically for `blurDataURL`).
- Hero photos may fade into the page with `mask-image` gradients instead of a hard edge.
- **Third-party embeds**: the Google map on `/kontakt` is the only one (see AGENTS.md for its limits). Any new embed loads only on click, behind a facade, unless the owner decides otherwise.
- Photo tiles: the focus ring is inset (`--focus-offset: -3px`) and painted over the photo.
- Hover zoom: `transform: scale(var(--image-hover-scale))` over 250ms on gallery and treatment images; a subtle `1.03–1.04` over 500–600ms on blog images.

### Base reset
Elements start unstyled: the `base` layer in `app/globals.css` removes margins, padding, borders, list markers and form control styles, and makes images, SVGs and videos blocks. Every module adds what it needs. `.sr-only` hides text visually but keeps it for screen readers.

### Icons
lucide-react only, always `className="icon"`, size through `--icon-size` on a parent (default `1.15rem`; `1rem` in dense rows, `1.25–1.5rem` in badges and quotes). Line icons in `currentColor`; accent icons are `--beige`. Brand glyphs come from `components/icons/`, filled in `currentColor`.

## 7. Hero

A new page starts with a plain `.section-shell` and a `.section-heading` holding the `h1`, optionally with breadcrumbs above, unless a photo hero is asked for. Existing heroes, each specified in its own module:
- **Full-screen `HomeHero`** (home only, `app/components/home-hero.*`): the only video hero and the only place where text sits on a moving image, readable thanks to approved shades.
- **Editorial split** (`/o-mnie`, treatment pages): text column + photo column on desktop, photo first on mobile. No overlay; the photo fades into the background or sits in a 1px `--line` frame.
- **Map and card** (`/kontakt` only, `AddressSection`).

## 8. Interaction states

- **Hover**: colour change to `--beige` (links, text buttons), fill swap (buttons), image zoom (cards). No movement or size change of text and buttons.
- **Focus**: one global rule in `app/globals.css`: `:focus-visible { outline: var(--focus-width) solid var(--focus-color); outline-offset: var(--focus-offset) }` (2px, `--beige`, 3px). Never write an `outline` in a module; set the variables instead: `--focus-color` on a dark container (links take it from `--link-hover-color`, so set it on the link itself), `--focus-offset: -2px`/`-3px` where the outline would be clipped. Never remove focus without a replacement.
- **Active / current**: same as hover, plus underline (`aria-current="page"`, `aria-pressed="true"`, `aria-selected="true"`, `data-active="true"`).
- **Disabled / empty**: a quiet `--muted` message, no greyed-out controls.

## 9. Motion

- Durations: `180ms ease` for colour, background and border; `250ms` for image zoom; `340–450ms` for accordions and carousels; `500–600ms` only for slow blog image zoom.
- Gallery thumbnails may fade-and-rise in on mobile (staggered 70ms); no other entrance animations. The only looping animation is the home hero's scroll cue.
- Every transition or animation gets a `@media (prefers-reduced-motion: reduce)` override that removes it.

## 10. Known inconsistencies

Existing deviations. Don't copy them into new work; fix them only when asked.

- The warm white `#fffaf5` (text on photos and video) and the overlay brown `rgba(42, 29, 22, α)` (darkening photos) have no tokens; `#fffaf5` overlaps with `--text` `#f7f4ef`.
- The home hero adds its own untokened values (shade brown `rgb(32 24 18)`, eyebrow `#f1e8de`, text shadow, wall colours, the `h1` `clamp()`). They stay in that hero.
- Footer links are below the 44px touch target.
