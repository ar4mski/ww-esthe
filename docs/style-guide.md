# WW-ESTHE style guide

The single source of truth for how the site looks. Read it before designing a mockup or changing any UI. It describes the design system **as it is implemented** in `app/globals.css` and the CSS Modules; when this file and the code disagree, the code wins and this file must be updated in the same change.

- Code rules (architecture, TypeScript, accessibility, SEO, validation) live in [CLAUDE.md](../CLAUDE.md). This file covers only the visual layer and does not repeat them.
- Brand, voice and the rules for writing copy live in [brand-and-tone.md](brand-and-tone.md).
- Every value below is a **token or a class to reuse**, not a number to copy. If a design needs something that is not here, pick the nearest existing value; add a new token only when nothing fits, and add it to this file in the same change.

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
| `--brown` | `#665444` | Dark brown surfaces: footer background, filled step circle on `/kontakt` and the first `Visit` circle from 1024px, primary button hover (via `--button-primary-hover`) | 6.5 : 1 |
| `--text` | `#f7f4ef` | Text on the `--brown` footer | 6.6 : 1 on footer |
| `--footer-heading` | `#fffdf9` | Footer headings, footer link hover and focus, text on the primary button | 5.8 : 1 on `--beige` |

Colours in use without a token (see §11): warm white `#fffaf5` (text on photos and video) and the overlay brown `rgba(42, 29, 22, α)` for darkening photos. The full-screen home hero (§7) adds its own: the shade brown `rgb(32 24 18 / α)`, the eyebrow `#f1e8de`, the text shadow `rgb(20 14 10 / α)` and, on wide landscape screens, the wall background `#7f6e5d` / `#7b6a59` / `#6f5e4e`; use them only there.
Google Maps attribution is the one place where Google's own look wins over the tokens: the official Google Maps logo is used unchanged (no recolouring, cropping or effects), and its text fallback is `Google Maps` in Roboto/system sans-serif 400, `#5e5e5e`, never uppercase. Don't reuse that grey anywhere else.

Inside `.section-tinted` `--muted` is redefined as `--accent`, `--line` becomes a 14% `--foreground` mix, and eyebrows, link hover, `.button-secondary` and `.button-link` use `--brown`: `--muted` (3.65 : 1) and `--beige` (3.72 : 1) fail 4.5 : 1 as small text on `#d5cdc2`. `--beige` stays fine for icons, borders and the focus ring (3 : 1). Put no other `--beige` text on the tint; use `--brown`.

Rules:
- `--beige` is the **only** accent. Don't introduce a second accent colour (no gold, pink, green).
- Text colour on light backgrounds is one of `--foreground`, `--accent`, `--muted` or `--beige`. Nothing else.
- Darken photos with the overlay brown, never with pure black.
- Pure `#fff` / `#000` only inside the full-screen image viewer and the before/after slider, and as `mask-image` stops.

## 3. Typography

Two families, both loaded in `app/layout.tsx`: **Geist** (`--font-geist-sans`) for body text and UI, fallback Arial; **Montserrat** 300 (`--font-display`, normal only, no italic) for `h1`–`h3`, set globally in uppercase with `0.04em` letter-spacing and line height `1.15`. Write heading text in normal sentence case; uppercase is CSS only. Geist weights: 400 body, 500 emphasis, 700 only for small uppercase labels and buttons.

**Which typeface:** Montserrat uppercase for short names: page and section titles, treatment, card, step and value titles (training names on `/o-mnie` are treatment names, so they count). Geist in sentence case, through the `.heading-text` class, for titles that are a sentence or question meant to be read, headings inside long-form documents, and small labels and UI chrome:
- the blog: article title `h1`, featured post title, blog card titles (also on the home page and under related posts), the empty state, article body `h2`/`h3`. Article titles are long questions that would take 3–4 uppercase lines on a card, so blog cards stay Geist next to Montserrat treatment cards on purpose;
- treatment pages (`/zabiegi/[slug]`): every `h2`/`h3`, including the shared video section; only the hero headings (treatment name `h1` and the subtitle `h2` "Dla kogo jest zabieg?"), the description title ("Na czym polega zabieg"), the "Moje prace" section title, the FAQ title `h2`, the `BookingCta` title (as on other pages) and the "Przed zabiegiem" / "Po zabiegu" group headings are Montserrat. The page has many long content headings (client decision). Set by the `.page :is(h2, h3):not(…)` rule at the top of `treatment-detail.module.css`. The group `h2` uses the normal section size; the list headings inside the groups (`h3`) are Montserrat `1.05rem`, `letter-spacing: 0.06em`, `margin-bottom: 1.1rem`, no hairline under them;
- legal section headings, the FAQ contact `h3`, the "Godziny otwarcia" / "Kontakt" / "Parking" labels on `/kontakt`, the cookie banner title;
- the footer group headings reset only `font-family` and keep their own uppercase label style. One Montserrat exception the other way: the home review quote (`GoogleReviews`) is Montserrat 300 in sentence case (not uppercase) at `--heading-2-size`, line height `1.35`, `--foreground`, centred, because it is read as a large quote, one at a time; and the three contact channels under the `/kontakt` card (phone, e-mail, Instagram handle) are Montserrat **400** in sentence case at `max(1.25rem, var(--heading-3-size))` (20 → 24px), line height `1.3`, `--foreground`, because they are the page's key values (uppercase would garble the e-mail address; 300 looked too thin at this size). The 400 weight is loaded only on `/kontakt` (`app/kontakt/components/contact-font.ts`, `latin` subset, `--font-display-regular`), never for headings; don't use Montserrat for other running text. One serif exception: **Cormorant Garamond** 500 (`--font-serif`, defined in `components/serif-font.ts` and imported only by the components that use it, so it is preloaded only there) for stat numbers: the shared `AboutStats` component (`AboutMe` section on home and contact and the `/o-mnie` hero) and the facts rows on treatment pages (`TreatmentFacts`, same style: `--beige`, `--heading-1-size`, line height 1, label `--muted` under it; plus `lining-nums`, so "1" doesn't read as a capital I); don't use it elsewhere. Italic is not used anywhere.

### Scale

| Role | Size | Line height | Other | Where |
| --- | --- | --- | --- | --- |
| Display (hero `h1`) | `--heading-display-size` (32 → 48px) | 1.15 | — | `/o-mnie` hero |
| `h1` | `--heading-1-size` (28 → 40px) | 1.15 | Montserrat 300, uppercase | Page titles; large quotes |
| `h2` | `--heading-2-size` (24 → 32px) | 1.15 | Montserrat 300, uppercase | Section titles |
| Card title | `--heading-card-size` (18 → 24px) | 1.15 | Same value as `h3`; the roles stay distinct | Treatment cards in a grid |
| `h3` | `--heading-3-size` (18 → 24px) | 1.15 | Montserrat 300, uppercase | Step titles, values, training names |
| Lead | `1.05rem` | 1.6 | `--accent` | First paragraph under a hero or quote heading |
| Body | `1rem` | 1.6 | `--muted` (global `p`) | All paragraphs |
| Article body | `1.0625rem` | 1.8 | `--accent`, measure `42rem` | Blog posts |
| Small / meta | `0.85–0.95rem` | 1.5 | `--muted` | Prices, dates, card meta, captions |
| Label | `0.75rem` | — | uppercase, `0.08em` (or `0.14em`), `--beige` or `--accent` | Category over a card, section and hero eyebrow |
| Button / text link | `0.75rem` | — | 700, uppercase, `0.08em` | `.button`, `.text-link` |

On desktop each step of the scale is about 1.2–1.33× the next one (48 / 40 / 32 / 24px); keep that rhythm if a token ever changes. All heading sizes are fluid `clamp()` tokens; never write a new `clamp()` or a fixed `rem` size for a heading. The size follows the role, not the page:

- Page title `h1` without a photo hero (`/zabiegi`, `/galeria`, `/blog`, `/cennik`, blog article, legal pages): `--heading-1-size` (the global `h1`, no override). One exception: the `/kontakt` `h1` is the address inside the card over the map (§7) and uses `--heading-2-size`, so the two lines fit the `26rem` card.
- Section `h2`: `--heading-2-size` (global). Article `h2` too.
- Sub-heading inside a section, document or banner (article `h3`, legal sections, cookie banner title, blog card title, step and value titles): `--heading-3-size`.
- Group heading in a list and treatment card title (`/cennik` categories, treatment grid): `--heading-card-size`.
- Allowed emphasis: a quote `h2` set at `--heading-1-size` (`/o-mnie`), the `/o-mnie` hero `h1` at `--heading-display-size`.
- One exception to the scale: the full-screen home hero `h1` is `clamp(2.1rem, 4.4vw, 3.4rem)` (§7). Don't reuse it.

Line height may be adjusted locally for long multi-line titles (not below `1.1` for Montserrat headings; the Geist article title uses `1.05`); the size may not.

### Text rules
- **Eyebrow** (`.eyebrow`): a short line above a section heading styled as a Label: `0.75rem`, uppercase, `0.14em`, `--beige`. Write the markup in normal sentence case; uppercase is CSS only. On a dark background or photo, override the colour locally (like the hero's `#fffaf5`). **Use one only where the heading alone does not say what the section is** (a claim as heading, a brand line in a hero, a bare category name, an error code); never a label that repeats the heading. Kept today: home hero, `AboutMe`, the `/o-mnie` knowledge band, the blog category page, `StatusPage`. `BookingCta` has no eyebrow.
- **Voucher rule** (client request, from the gift voucher and business card): a horizontal line `1.5rem` long, 1px thick, square ends. Under an eyebrow that is directly followed by an `h1`/`h2` (`.eyebrow:has(+ :is(h1, h2))`): the eyebrow's own colour (`currentColor`), `0.6rem` below the text and `1.1rem` above the heading. Alone above the `h1`/`h2` of a `.section-heading` that has no eyebrow: the heading's own colour (`currentColor`), `1.1rem` above the heading. Left with the text, centred where the text is (`BookingCta`, desktop `/cennik` intro, desktop home "Twoja wizyta krok po kroku"). Elsewhere put the global class on the element instead of redrawing the line in a module: `.rule-above` (line above, e.g. the `BookingCta` heading, `/galeria` "Wszystkie prace", the `FaqSection` title, the carousel end card title) or `.rule-below` (line under, the `PageHero` eyebrow); to centre the line, set `--rule-inline: auto` next to `text-align: center` (it inherits; never target the pseudo-element from a module); "Przed i po" on `/galeria` has none by client decision. Small labels such as the FAQ contact `h4.eyebrow` get no line.
- **Balanced headings**: `h1` and `h2` have `text-wrap: balance` (`globals.css`), so a long uppercase heading breaks into even lines instead of leaving one word alone ("Twoja wizyta / krok po kroku"). Browsers without support ignore it.
- **Readable measure**: headings in `.section-heading` max `38rem`; paragraphs about `28–42rem`; article body `42rem`. Long headings may be capped in `ch` (`13ch`, `14ch`).
- **Justified text** (client request): only long running text is justified, through the global `.text-justified` class (`text-align: justify` on `p` descendants except `.eyebrow`), on mobile and desktop but not on tablet (640–1023px): two-column text is too narrow there and the gaps get too wide. Put it on the wrapper of that text, never on the global `p` (it would break inherited centring). There is no automatic hyphenation: `hyphens: auto` looks poor in Polish, so the word gaps stretch instead, which reads well only in long text, so keep justified blocks long and wide. The class only affects `p`; list items (`li`), `dd` and headings are never justified. To opt a paragraph out inside a justified wrapper, give it its own `text-align` in the module (a class + `p` selector wins, as on the `/o-mnie` values).
  - **Justified**: only on treatment pages: the intro (`forWho` paragraphs), the description, the recovery paragraphs (the `.text-justified` blocks, not the lists in them).
  - **Exception, treatment pages** (local rule in `treatment-detail.module.css`): below 640px the text is left-aligned, not justified (F16, 10 Dec 2026: a phone column without hyphenation got wide gaps). On tablet (640–1023px) it is justified together with `hyphens: auto`, overriding the global tablet opt-out, because the text columns are narrow there. Desktop is justified without hyphenation. Other pages using `.text-justified` keep the global behaviour.
  - **Never justified**: the whole blog (article body and lead, cards, featured post), the legal pages (terms, privacy policy), treatment cards (home and `/zabiegi`), FAQ answers, hero descriptions, the treatment gallery description, `/cennik`, `/kontakt`, `/galeria`, the home page, the footer, the cookie banner, eyebrows, labels, meta lines, captions and centred text.
- Numbers in tables of hours or prices use `font-variant-numeric: tabular-nums`.

## 4. Layout

### Container and sections
Every section uses the global classes; don't recreate them in modules.

| Class | What it does |
| --- | --- |
| `.section-shell` | Content column `max-width: var(--content-max-width)` (1180px), centred. Padding `2.5rem var(--section-gutter)`, `3.5rem` top and bottom from 1024px. Top padding `1rem` below 640px when the section starts with breadcrumbs. |
| `.section-tinted` | Full-width `--section-tint` band; content stays aligned to the content column. Combine with `.section-shell`. |
| `.section-surface` | Full-width white (`--surface`) band, same column logic as `.section-tinted`, no colour overrides (every text and line colour has more contrast on white). Sets `--section-background` for children that mask a line with the band colour (the `Visit` circles: `var(--section-background, var(--background))`). One per page, for a process or steps section (home "Twoja wizyta krok po kroku", treatment "Przed zabiegiem"); the tinted band stays for the booking prompt and FAQ. |

Anything that has to line up with the content column outside `.section-shell` (header, footer, hero container, full-width hairlines) uses `--content-max-width`, never a literal `1180px`. Inset to the column with `max(var(--section-gutter), calc((100% - var(--content-max-width)) / 2 + var(--section-gutter)))`.

`--section-gutter` (`1.25rem`, `2rem` from 640px, defined on `:root`) is the single source of the side gutter. `.section-shell`, `.section-tinted` and the carousel bleed use it; never repeat the literal values.
| `.section-heading` | Section header: eyebrow, `h2`, optional description. `max-width: 38rem`, `margin-bottom: 2.25rem`. |
| `.section-heading-row` | Heading and an action (e.g. a `.text-link`) side by side, action bottom-aligned with the description, from 640px; on mobile the action moves below the section content. Rendered by `PageSection` when `action` is passed. |

- Prefer `PageSection` (`components/page-section.tsx`) for a standard section: it renders `.section-shell`, the `.section-heading` header, the eyebrow, the heading (`h2` or `h1`) and `aria-labelledby`.
- **Section rhythm**: sections sit directly on top of each other with their own padding: `2.5rem` on mobile and tablet, `3.5rem` from 1024px (raised on desktop on 5 Dec 2026: the content felt cramped; reduce it locally where a section needs less). Alternate plain and tinted bands to separate topics; between two plain sections the voucher rule above the heading separates them, no hairline. Hairlines stay for lists, dividers in fact columns and frames.
- Typical page: hero → content sections (plain / tinted alternating) → `FaqSection` (tinted) and/or `BookingCta` (tinted) → footer. `BookingCta` can stand wherever a booking prompt fits a page; usually it closes it. **Symmetric band edge:** the space from the last content of the section above to the band edge equals the space from the band edge to the first thing in the band: the monogram on phones (the standard padding), the voucher rule from 640px (the band's padding plus the inner `2rem` of `.cta`). So the `.section-shell` directly before `BookingCta` gets those `2rem` more at the bottom from 640px (rule in `booking-cta.module.css`), and a section's last element must not add its own bottom margin or padding (measure to the text, the image or the hairline).
- Full-bleed content (hero imagery) breaks out of the column with `width: 100vw; margin-left: 50%; transform: translateX(-50%)`, as in `HomeHero` and the `bleed` `GalleryPreview` (there `min(100vw, 1920px)`, from 1024px only `--content-max-width`).
- **Home page rhythm** (Edytorial, 10 Dec 2026): hero → Zabiegi → O mnie (`wide`, `1.5rem` more on top on phones) → Twoja wizyta (`.section-surface`) → Moje prace (`bleed`, top padding `4rem`, `6rem` from 1024px) → Co mówią klientki → Wiedza o pięknie → `BookingCta`. Filters, headings, "Zobacz więcej" and all text stay in the content column; only the photos break out.
- **Treatment page rhythm** (10 Dec 2026, same template for every treatment): hero (standard section padding; on phones `1rem` on top like every section opening with breadcrumbs and none at the bottom) → description (with the facts row from 640px) → video (if any) → Moje prace (`bleed-until-desktop`: below 1024px edge to edge with top padding `4rem` and no hairline; from 1024px in the column like the default grid, with the hairline above and the standard padding) → "Przed zabiegiem" (`.section-surface`, padding `3rem`, `5rem` from 1024px: preparation and contraindications) → "Po zabiegu" (plain, padding `3rem` / `5rem` top like "Przed zabiegiem", `3rem` / `4rem` bottom: numbers row, reactions + symptoms, aftercare). **Facts rows** (`TreatmentFacts`, one component for all three: price + duration in the phone hero, price, duration, recovery and sessions above the description from 640px (no section hairline there: the row's top line separates it from the hero), recovery numbers in "Po zabiegu"): `2.5rem` from the row to the content below it (`1.5rem` above and below in the phone hero); no icons; a serif value (§3) with a `0.85rem` `--muted` label under it, a value that is a sentence ("Ustalana indywidualnie") in Geist `1.1rem`; an optional note (`sessionNote`, e.g. "dopigmentowanie po 4-6 tyg.") as a `0.75rem` line under the label; `border-block` hairlines, `padding: 1.5rem 0`, minimum gap `2rem`. Items are sized to their content and centred inside; below 640px a row shows at most its first two items (the rest only from 640px, e.g. the sessions count in "Modelowanie ust" "Po zabiegu"), so order a row's facts by importance; below 1024px three or four are spread with `space-between` (first at the column's left edge, last at its right), two with `space-evenly`; from 1024px always `space-evenly` (equal space between items and at the outer edges) → FAQ (plain, hairline above) → `BookingCta`. Both groups: eyebrow + `h2` header, then two blocks stacked below 1024px and in two equal columns (gap `4rem`, tops aligned) from 1024px; lists one column inside a block, except the contraindications (`0.92rem`, row gap `0.5rem`, two columns only at 640–1023px). The symptoms label is an `h4.eyebrow` (`margin: 1.75rem 0 0.75rem`).
- **`/kontakt` rhythm**: map and card → Zajrzyj do gabinetu (`bleed-until-desktop`, top padding `4rem` below 1024px, standard from 1024px) → FAQ (tinted) → `AboutMe wide`.

### Breakpoints and columns
Only `min-width: 640px` (tablet) and `min-width: 1024px` (desktop). Three documented exceptions:
- The full-screen home hero (temporary, until horizontal footage): cut-out figure or video depends on `(orientation: landscape) and (min-width: 1024px)`, and its JS uses the complement `(orientation: portrait), (max-width: 1023px)` for the video and the poster preload (§7).
- The site header: the desktop nav appears at `min-width: 800px`, because all links fit in one row only from that width.
- The Google reviews section on the home page: the reviews stay a carousel at every width, one review per view (a centred quote in a `44rem` column under a column-wide hairline, with the page counter). Its rating number also has one-off sizes (`3.5rem` / `5rem` from 640px, `--font-display` 300); from 640px it sits level with the top of the heading block, with `1.5rem` stars and a `1rem` count.

| | Mobile < 640 | Tablet ≥ 640 | Desktop ≥ 1024 |
| --- | --- | --- | --- |
| Side gutter (`--section-gutter`) | `1.25rem` | `2rem` | `2rem` (content max `--content-max-width`) |
| Typical card grid | 1 column (or list rows) | 2–3 columns | 3 columns |
| Photo grid | 2–3 columns, gap `0.15–0.25rem` | 4 columns, gap `0.5rem` | 4 columns |
| Photo strip, edge to edge (`GalleryPreview variant="bleed"`) | 2 columns, gap `2px`, no tile border | 4 columns (4 × 2), gap `2px` | 4 columns (4 × 2), square tiles, `min(100vw, var(--content-max-width))` wide (one gutter past the text column on each side); home only. Variant `bleed-until-desktop` (treatment "Moje prace", `/kontakt` office photos) switches back to the in-column photo grid here |
| Two-part section (text + media/list) | stacked | stacked or 2 equal columns | 2 columns: `2fr 3fr`, `1fr 1fr` or `4fr 6fr`, column gap `4rem` |

Use `minmax(0, 1fr)` in grid tracks and `min-width: 0` on flex/grid text children so long Polish words don't overflow. Where a block only changes position across breakpoints, use grid areas and keep one DOM element.

### Spacing
The site uses `rem` values on a loose 0.25rem grid. Reuse these steps:

| Step | Typical use |
| --- | --- |
| `0.25–0.5rem` | Label to title, icon to text, photo grid gaps |
| `0.75rem` | Button groups, small list gaps |
| `1rem` | Between paragraphs, `h2` bottom margin, card inner gaps |
| `1.25–1.5rem` | Card grid gaps, list item padding, `h1` bottom margin |
| `2–2.5rem` | Column gaps on tablet, section padding below 1024px, heading → content on mobile |
| `3–4rem` | Desktop section padding (`3.5rem`), column gaps on desktop, large separations inside a section |

## 5. Lines, shapes and depth

- **Hairlines**: `1px solid var(--line)`. Used for list separators (FAQ, trainings, values, price list), dividing a section from the one above (inset to the content column), vertical dividers in fact columns and info blocks (`border-left` + `padding-left: 1.25rem`), and around the map and treatment images.
- **Header**: `1px` bottom border in `--beige`. It has two states, shown or hidden, never in between: scrolling down past its own height slides the whole header up (`0.25s ease`) except its bottom border, which thickens to `2px` and stays at the top of the screen as a thin `--beige` bar, any scroll up brings it back, and it is always shown near the top, while the mobile menu is open and while the keyboard focus is inside it. One extra state, **over the hero**: while a section with `data-header-overlay` (only the full-screen home hero) is under the header, `SiteHeaderShell` sets `data-over-hero="true"`, and the background and border turn transparent, the logo white (`filter: brightness(0) invert(1)`), and the nav links, burger and focus ring `#fffaf5`. It switches back to the light header once the hero's bottom edge reaches the header's bottom edge. The mobile menu opened over the hero keeps the white logo, burger and `#fffaf5` links; the header bar and the dropdown get one semi-transparent shade, the hero's shade brown `rgb(32 24 18 / 92%)`, with no border, so the links stay readable on light video frames; a soft shadow under the dropdown (`0 1.5rem 2.5rem rgb(32 24 18 / 45%)`) blends its bottom edge into the video. The mobile dropdown fades in and out (`opacity 0.3s ease`, `@starting-style` and `display … allow-discrete`) with the same timing as the header's background, so over the hero the bar and the menu darken and clear as one block (the dropdown's shade over the hero doesn't depend on `data-menu-open`, so it doesn't flash the light background while fading out); the header restores `overflow: hidden` only after the fade-out. Before hydration, CSS (`:root:has([data-header-overlay])`) already shows the transparent state, so it doesn't flash. The switch on scroll is a `0.3s ease` colour/filter transition (none with reduced motion); a route change to or from the home page switches at once, so the light header never fades out over the hero.
- **Radius**: `0` for photos, cards and sections. Controls (buttons) use `--radius-control` (3px). `50%` only for circles.
- **Circles**: 1px border, content centred. Numbered steps with a `--beige` (or `--brown`) border and the number in the same colour; from 1024px the first `Visit` circle is filled `--brown` with the number in `--surface`, to show where the visit starts; icon badges `3.5rem` (`4rem` desktop) with a `--line` border and a `--beige` icon.
- **Shadows**: essentially none. Allowed only on floating layers (open mobile menu `0 0.75rem 1.5rem rgba(32,32,32,.08)`, cookie banner, the `/kontakt` card over the map `0 18px 38px rgb(32 32 32 / 6%)`) and a very soft one on featured photos (`0 18px 38px rgba(32,32,32,.05–.08)`). The `/kontakt` card is the only white card with a shadow; don't use it for content cards.
- **Embossed monogram**: the WW mark (`Monogram`, `components/monogram.tsx`) filled with the colour of the surface it sits on, so only two `drop-shadow`s show it: a light edge top-left (`-1px -1px 0 rgb(255 250 245 / 65%)`) and a dark edge bottom-right (`1.2px 1.4px 1px rgb(29 29 27 / 20%)`). Decorative (`aria-hidden`). In `BookingCta` it is a `5.5rem` seal centred above the heading on phones, in the flow and fully visible; from 640px it is absolutely positioned at `left: calc(50% + 15.5rem)` (tied to the centred text, never to the band's edge), `460 × 536px`, `top: -90px`, behind the content and cropped by the band's `overflow: hidden`. Used only in `BookingCta` and the `monogram` end card of the home treatment carousel (`CarouselMoreCard`, `240px` wide, cropped at the card's top-right corner); it is the only shadow outside floating layers and photos. Don't add it to other sections without a design.

## 6. Components and patterns

Reuse before building. If a pattern below fits, use it as is.

### Buttons and links
`.button` is only the shared base and always takes one level modifier. All levels have the same type (uppercase 0.75rem/700, `letter-spacing: 0.08em`) and height (`padding: 0.8rem 1rem`; `.button-link` `padding-inline: 0.25rem`), a 1px border and `--radius-control` corners. Labels are short Polish verbs ("Zarezerwuj wizytę", "Zapytaj o zabieg"). A button with a direct `.icon` child becomes an inline-flex row with a `1rem` icon. The cookie banner uses the same buttons.

| Level | Class | Look | When |
| --- | --- | --- | --- |
| 1. Primary | `.button .button-primary` | `--beige` fill, `--footer-heading` text; hover `--button-primary-hover` (`--brown`) | **Booking** (Booksy), the main choice in the cookie banner. At most one per screen. |
| 2. Secondary | `.button .button-secondary` | `--beige` border and text; hover fills `--beige`, `--surface` text | **Alternative**: a question (Instagram) next to a primary button; other standalone secondary actions. |
| 3. Link | `.button .button-link` | `--beige` text, no border, underline on hover/focus | A text action next to a secondary button (review links, error pages). |

Other link styles: `.text-link` (uppercase, centred block: "Zobacz więcej" under a grid, a link below a button pair), a plain `<a>` (navigation in content, lists of contact channels), `.interactive-underline` (text buttons: filters, tabs).

- Booking: always `BookingButton`, questions: always `MessageButton` (`components/cta-buttons.tsx`). They point to `siteConfig.bookingUrl` (Booksy) and `siteConfig.messageUrl` (Instagram DM) and keep analytics working. "Umów konsultację" appears only as the text link under the `Visit` timeline.
- Only a secondary button stands next to a primary one; never two primary buttons. A link never shares a row with buttons: it goes on its own line below the pair.
- Every button group (a pair, or a button with a `.button-link`) is wrapped in `.button-group` (`globals.css`), primary first: a full-width column with centred labels on mobile, a row from 640px. Add `.button-group-center` to centre the row (`BookingCta`). The module only adds context (`margin-top`, `grid-area`). The same gap on every page; don't add a wider column gap.
- External links (`target="_blank"`) always use `rel="noopener noreferrer"`.
- The full list of channels (Instagram, WhatsApp, Messenger, phone, e-mail) appears only as links with icons: `ChannelLinks` on `/kontakt` and in the footer. The FAQ contact block (below the questions on mobile and tablet, left column on desktop) pairs a vertical `ChannelLinks` ("Zapytaj") with a `BookingLink` to Booksy ("Zarezerwuj").
- Touch targets: at least `2.75rem` (44px) high. For a text link, reach it with vertical padding `calc((2.75rem - 1lh) / 2)` and take the extra space out of the container (header nav and mobile menu links: no list gap, menu panel padding `0.75rem` on top and bottom), so the layout doesn't loosen. Footer links are still below it (open decision in `docs/todo.md`).

**CTA icons**: the icon names the place the link opens, not the action.

| Link opens | Icon | Where |
| --- | --- | --- |
| Booksy (`siteConfig.bookingUrl`) | `BooksyIcon` | buttons, footer "Rezerwacja online", FAQ "Booksy", any booking link |
| Instagram DM (`siteConfig.messageUrl`) | `InstagramIcon` | "Napisz do mnie", "Zapytaj o ten zabieg", contact card "Napisz", footer |
| WhatsApp / Messenger | `WhatsAppIcon` / `MessengerIcon` | channel links, footer |
| phone (`tel:`) | lucide `Phone` | contact, footer |
| e-mail | lucide `Mail` | contact, footer |
| Google Maps (`mapsUrl`) | lucide `Navigation` (directions) / `MapPin` (address) | contact card "Trasa" / address lines |
| a page of this site | no icon | text links ("Zobacz więcej", "Poznaj całą ofertę", "Umów konsultację") |

Calendar and clock icons only mark dates and times (blog post meta, "Godziny otwarcia"): information, not links.
- Plain links: inherit colour, no underline at rest; hover/focus/current → `--beige` + underline (`--link-underline-thickness`, `--link-underline-offset`). Links inside a sentence are underlined at rest: `.inline-link`, or a module rule in long text (articles, cookie banner).

### Question note
A quiet prompt under a long list, treatment pages only for now (under the contraindications): `aside` with a top hairline (`margin-top: 2.5rem; padding-top: 1.75rem`) carrying a `2.5rem` `--beige` segment at its start (the voucher rule laid on the line), a question in Montserrat 300 sentence case (not uppercase) `1.35rem` / `1.3` in `--foreground`, a `0.95rem` `--muted` sentence and a `MessageButton` (secondary), full width below 640px.

### Section header
Optional eyebrow (`.eyebrow`) → `h2` → optional description `p`; with no eyebrow the heading carries the voucher rule (§3). Left-aligned. Centred only in `BookingCta` and the desktop `/cennik` intro.

### Filters and category lists
Text items in one row (`gap: 1.25rem`), `--muted` at rest, the active one `--beige` and underlined (`aria-pressed` / `aria-current` / `aria-selected`), no pills or backgrounds. Each item is `2.75rem` tall through its vertical padding (`padding-block: var(--filter-item-padding)`, `0.625rem`). The spacing lives in `.filter-row` itself (`margin-block: -0.125rem 1.5rem`), and the heading or `.section-heading` directly above a row (or above a `nav` holding it) gets `margin-bottom: 1.5rem`, because the filters belong to it. Result on every filter: about `33px` from the heading text to the filter text and `36px` from the filter text to the content.
- One pattern, the global `.filter-row` (`app/globals.css`, `@layer components`) driven by `useFilterRow` (`hooks/use-filter-row.ts`), for button filters (`CategoryFilter`, `components/category-filter.tsx`: home "Moje prace", `/galeria`) and link lists (the blog category nav).
- Below 1024px: one line that never wraps and scrolls sideways (native scroll, no snap, no arrows, hidden scrollbar). It bleeds to the right screen edge by `--section-gutter`, like `Carousel`. A side with hidden items fades out over `3rem` (`mask-image`); no fade when everything fits or at the scrolled end. On load the active item is scrolled fully into view (without moving the page). Focus ring inside the item (`--focus-offset: -2px`).
- From 1024px: a plain row inside the column that may wrap.
- Never wrap into several lines below 1024px and never hide items behind "Więcej...". Don't add spacing to a row in a module; if one ever needs it, use only `margin-block` / `margin-bottom`, never `margin`/`padding` shorthands that would reset the row's right bleed.

### Lists of items
- **Hairline list**: items separated by `border-top: 1px solid var(--line)`, last item also `border-bottom`; vertical padding `1–1.75rem`. Used for values, trainings on `/o-mnie` (rows on tablet and the "Pozostałe szkolenia" list), price rows.
- **FAQ**: native `<details>` via `FaqItem` / `FaqSection` with a `▾` marker that rotates. Hairlines only between the questions: none above the first or below the last (10 Dec 2026).
- **Numbered steps**: `<ol>` with circles carrying the number (see §5). `Visit` is a vertical list with the line running down between the circles below 1024px, and from 1024px a centred horizontal timeline: centred heading above, four columns (gap `2rem`), each circle in the middle of its column, the line running from one circle's edge to the next and stopping after the last step; number, title and text of all steps share three grid rows (`subgrid`), so the texts start level when a title wraps; the centred text link "Umów konsultację" (Booksy, new tab) under it. Below 1024px the same link sits left-aligned under the list (`2rem` above). The first circle is filled `--brown` with `--surface` text at every width. Every width shows the same short step texts.
- **Meta line**: items separated by `·` in `--muted`, `0.85rem` ("Organizator · Rok"). Blog `PostMeta` (date and reading time only) marks each item with a decorative `1rem` icon (`CalendarDays`, `Clock`) instead of the dot. The article author is shown at the end of the post, in the article footer ("Tekst: …").

### Cards
No box, border or background: an image on top, text below, aligned to the image edge, `1.25rem` from the image in every card (`TreatmentCard` grid variant, `BlogCard`). The one exception is the carousel end card (see Carousel below).
- **`/zabiegi` grid**: the promoted treatments first under the label "Najczęściej wybierane" (an `.eyebrow`; the list is `featuredTreatmentSlugs` in `data/treatments.ts`), a column-wide `--line` hairline, then the other treatments under the label "Poznaj też" (an inviting label, not "Pozostałe zabiegi", which would make them sound like leftovers). Both labels sit `1.25rem` above their grid. All cards are the same plain grid cards (the label and the order set the featured group apart, no frame or fill), in the same grid (1 column; 3 columns from 640px, column gap `1.25rem`, `1.5rem` from 1024px; between card rows `2.5rem`, `3rem` from 1024px). At 640–1023px the card titles are hyphenated (`hyphens: auto`), because a long word ("Radiofrekwencja") is wider than a third of a small tablet.
- Image: fixed aspect ratio, `object-fit: cover`, hover zoom inside an `overflow: hidden` wrapper.
- Then a small uppercase category label in `--beige`, the title (`h3` or `--heading-card-size`), 2–3 lines of `--muted` text, and a meta row pinned to the bottom (`margin-top: auto`) with a top hairline.
- Every card is one link: the `Link` wraps the image and text (`BlogCard`, `CarouselMoreCard`: the card itself; `TreatmentCard`: the `.row` inside the `article`), never a separate image link and button. Text keeps its colours on hover (`a.<class>` sets `--link-hover-color: var(--foreground)` and removes the underline); the image zooms and one element turns `--beige` (blog title, treatment "Zobacz zabieg"). Focus: the global ring in `--beige`.
- Blog cards outside the blog (the home page "Blog" section) are the same `BlogCard` as on `/blog`, description included. On the home page the 3 posts sit in a `Carousel` below 1024px.
- In a multi-column grid, make the card a subgrid (`grid-row: span <number of children>; grid-template-rows: subgrid`) so titles, text and meta of neighbouring cards line up even when a title wraps to more lines. The parent grid then has `row-gap: 0` and the space between card rows comes from the cards' `margin-top` (see `blog-card` and `post-grid`). Wrappers between the card and its content (`treatment-card`: card → row link → copy) must be subgrids too, and each subgrid sets `row-gap: 0` because it inherits the parent's row gap.

### Carousel
`Carousel` (`components/carousel/`) turns a row of cards into a horizontal scroller on small screens. Use it for card rows on the home page (treatments, reviews, blog); full lists on their own pages stay grids.
- Native horizontal scroll with `scroll-snap` to the left content edge; no arrows, dots, autoplay or looping ("light and premium", client decision). The one exception is the `counter` carousel (reviews), below.
- Optional page counter (`counter`, reviews only): "1 / 5" after the indicator in one row (`gap: 1rem`), `0.75rem`, `--muted`, `0.08em`, tabular numbers, `aria-hidden`. In this mode the carousel is controllable without swiping, because one review per view gave a mouse no way to the next one:
  - The segments are buttons in a group (`aria-label` "Opinie: wybierz", each "3 z 5", `aria-current` on the active one) with a `2.75rem` hit area and the same 1px line in `::before`, `--muted` on hover; `.status` `margin-top` is reduced by the hit area so the line stays where it was.
  - From 1024px two arrow buttons (lucide `ArrowLeft`/`ArrowRight`, `2.75rem`, no border, `--foreground`, `--beige` on hover/focus, like the `/galeria` pager) follow the counter; they wrap from the last item to the first. Below 1024px phones and tablets swipe.
  - `ArrowLeft`/`ArrowRight` on the focused track move one item. Every move uses `scrollTo` on the track (`auto` with reduced motion), never `scrollIntoView`.
- Item width: `90%` of the content column on mobile (a peek of the next card), `47%` from 640px (two cards and an edge of the third). Gap `1.25rem`. The track bleeds to the right screen edge by `--section-gutter`, so the peek is not cut off.
- Items stretch to equal heights; the meta row stays at the bottom of the card.
- Under the track a segmented 1px line, one segment per item: `--line`, the active one `--foreground` (`180ms` colour transition, none with reduced motion). Decorative (`aria-hidden`), except with `counter`.
- `until="desktop"` (default): a carousel below 1024px. `until="never"`: a carousel at every width (reviews, item width `100%`: one review per view; items share the tallest one's height, so a shorter review is centred vertically). From the breakpoint the section's own grid, passed as `className`, takes over.
- The track is a focusable named region (`tabindex="0"`, `aria-label`), so arrow keys scroll it; a `ul` track keeps its list semantics.
- Its styles live in the `components` cascade layer, so a section class on the track always overrides them. Set the section's grid only from the breakpoint up.
- **End card** (`CarouselMoreCard`, `components/carousel/`): the last item of the home treatment and blog carousels, leading to the full list. Below 1024px it replaces the section header's `.text-link` (hidden there by a page class); from 1024px the card is hidden and the link shows. The whole card is one link, with no eyebrow: a title `span` in Montserrat 300 uppercase with the voucher rule above it (`.rule-above`, in the title colour), a `0.95rem` text, and an uppercase `0.75rem`/700 label followed by a 1px line that grows on hover/focus (`180ms`, none with reduced motion), all aligned to the bottom of the card (`padding: 2rem 1.75rem`). It fills the item height (from 640px it spans the same subgrid rows as its neighbours). Two variants:
  - `monogram` (treatments): `--section-tint` background, label `--brown`, text `--accent`, embossed monogram (§5); title `--heading-3-size`, line `1.5rem` → `2.5rem`.
  - `minimal` (blog): no background, a 1px `--line` frame, label `--beige`, text `--muted`; title `--heading-card-size`, line `3rem` → `4.5rem`. On top a decorative photo (`image` prop, `gabinet-02.jpg`, empty alt), edge to edge inside the frame, with the blog card ratios (`5 / 3`, `4 / 3` from 640px) and zoom, so its image row lines up with the neighbouring cards.
  - The reviews carousel has no end card.

### Imagery
- Always `next/image`. Photos are warm and natural; never add saturated colour filters.
- Common aspect ratios: `4 / 5` gallery thumbnails and training media, `5 / 3` treatment and blog cards, `4 / 3` featured posts, `8 / 5` and `5 / 4` treatment detail, `3 / 2` article images. Reuse one of these before inventing a new ratio.
- Placeholder background while loading: `--line` or `--section-tint`. Hero photos (home video poster, `/o-mnie`) show a blurred version of themselves instead: import the image statically so Next generates its `blurDataURL` (`placeholder="blur"` on `<Image>`; with `getImageProps` and `<picture>`, as in `HomeHero`, the `blurDataURL` goes into a CSS custom property drawn as the container's background).
- **Third-party embeds**: the one embed, the live Google map on `/kontakt` (`MapEmbed`), loads with the page for every visitor, regardless of cookie consent (owner decision, 10 Dec 2026; the privacy policy describes it). It is `loading="eager"` because it is the first thing on the page, sits in a fixed-height box with a `--section-tint` background (no layout shift, no grey flash) and keeps Google's own marker, controls and attribution, never covered. Any new embed loads only on click, behind a facade, unless the owner decides otherwise.
- **Video inside content** (training cards on `/o-mnie`, `TrainingVideo`): a muted, looping, decorative clip in a fixed-ratio frame showing its poster. Without reduced motion it plays by itself on phones while on screen, and from 640px while a mouse hovers over it; a click/tap toggles it, and it pauses when scrolled away. The whole frame is one button (`aria-label` "Odtwórz film" / "Zatrzymaj film", `--focus-offset: -3px`, `--focus-color: #fffaf5`); a `2.75rem` circle in the bottom-right corner shows the state (`0.75rem` inset; on phones, where the media is edge to edge, `--section-gutter` from the right and `1rem` from the bottom): overlay brown at α `0.55` (`0.7` on hover), a `1rem` `#fffaf5` `Play`/`Pause` icon.
- Hero photos may fade into the page with `mask-image` gradients instead of a hard edge (`/o-mnie` hero, `AboutMe`).
- **`AboutMe wide`** (home and `/kontakt`): from 1024px a `6fr 5fr` grid (gap `4rem`), the photo `45rem` tall, running past the column to the screen edge but at most `12rem` past it, soft on every edge and strongest towards the text, with the text centred vertically against it. On phones `wide` adds `1.5rem` above the edge-to-edge photo, except right after a `.section-tinted` band (`/kontakt` FAQ), where the photo starts directly under the band so no light strip shows between them. Without `wide` it stays in the column.
- Photo tiles (`GalleryPreview`): the focus ring is inset (`--focus-offset: -3px`) and painted over the photo (the button isolates, the image sits at `z-index: -1`), so it shows on tiles that touch the screen edge.
- Hover zoom: `transform: scale(var(--image-hover-scale))` over 250ms on gallery and treatment images; a subtle `1.03–1.04` over 500–600ms on blog images.

### Icons
lucide-react only, always `className="icon"`, size through `--icon-size` on a parent (default `1.15rem`; `1rem` in dense rows, `1.25–1.5rem` in badges and quotes). Icons are line icons in `currentColor`; accent icons are `--beige`. Brand glyphs come from `components/icons/`. The booking button (`BookingButton`, every page) carries the Booksy "b" (`BooksyIcon`), not a calendar, because bookings go through Booksy. It is filled in `currentColor`, like every brand glyph, and Booksy allows its logo only in one solid colour. Its viewBox spans the glyph's width instead of `-2 -2 28 28`, because the mark is wide and would otherwise look much smaller than lucide icons.

### Cookie banner
`CookieConsent` (`components/cookie-consent/`): a fixed bottom layer (`--surface`, top hairline, soft shadow, `max-height: 85svh` and its own scroll), `role="dialog"` but not modal (no focus trap).
- **First layer** stays compact (about 210px at 390px): title (`margin-bottom: 0.25rem`), `shortDescription` at `0.85rem` followed inline by the "Polityka prywatności" link, a `·` and "Ustawienia" as a text button that looks like the link. Below, "Akceptuj wszystkie" (primary) and "Tylko niezbędne" (secondary) in one row of equal-width columns at every width (accept and reject equally easy); on phones with `padding-inline: 0.25rem` and a `0.5rem` gap so the labels don't wrap at 375px. Content padding `1rem 1.25rem 1.25rem` on phones.
- **Settings view** (from "Ustawienia" or the footer's "Ustawienia cookies"): the full description, the categories with checkboxes and "Zapisz wybór" in a `.button-group`.
- While it shows, it sets `--consent-banner-height` on `<html>` (`ResizeObserver`); `HomeHero` adds it to the copy's bottom padding and the scroll cue, so the copy and the booking button stay above the banner.

### Existing building blocks
`PageSection`, `BookingCta`, `Carousel`, `Monogram`, `FaqSection`/`FaqItem`, `BookingButton`/`MessageButton`, `ChannelLinks`, `Breadcrumbs`, `CategoryFilter`, `PostGrid`/`BlogCard`/`PostMeta` (`components/blog/`), `TreatmentCard`, `GalleryGrid`/`GalleryPreview`, `Visit`, `GoogleReviews`, `LegalDocument`, `StatusPage`, `BackgroundVideo`, `SiteHeader`, `SiteFooter`. Route-specific ones live in `app/<route>/components/`.

## 7. Hero

Two hero styles exist. A new page starts with a plain `.section-heading` (last item below) unless a photo hero is asked for.
- **Full-screen `HomeHero`** (`app/components/home-hero.tsx`, home only; the only video hero, on wide landscape screens temporarily a cut-out figure instead, see below): the video fills exactly one screen (`min-height: 100svh`) and slides under the header (`margin-top: calc(-1 * var(--header-height))`), so the header lies over it (§5). There is no blurred backdrop, side mask or split: one video/poster, `object-fit: cover`, `object-position: center 38%`, `filter: brightness(0.9) saturate(0.9)`. It loops like every `BackgroundVideo`; with reduced motion only the poster shows. The copy sits at the bottom of the content column (padding-bottom `4.5rem`, `5.5rem` from 640px, plus the cookie banner's height while it shows) on two shades of `rgb(32 24 18)`: the approved vertical gradient over the whole hero (50% at the top for the header, clear at 20–32%, then 55% → 92% to the bottom) plus a full-width shade under the copy block itself that rises from 0 to 60% over the space above the eyebrow. The second one keeps the copy above 4.5 : 1 on short screens and with a 4-line `h1`, where the copy rises into the clear band of the first. Text: eyebrow `#f1e8de` 500, `h1` `#fffaf5` at `clamp(2.1rem, 4.4vw, 3.4rem)` and `max-width: 12ch`, description `#fffaf5` (`max-width: 24rem`), all with a soft `rgb(20 14 10)` text shadow. Booking button as a warm-white outline: transparent, `#fffaf5` border and text (full width on phones); hover and focus fill it `#fffaf5` with `--foreground` text; focus ring `#fffaf5`. A decorative scroll cue (1px × `1.6rem`, `rgb(255 250 245 / 70%)`, centred `1.3rem` above the bottom) pulses slowly. This is the only place where text sits on a moving image; the shades make it readable.
  - **Wide screens: CSS background + cut-out figure** (temporary, until horizontal footage): on landscape screens from 1024px (`(orientation: landscape) and (min-width: 1024px)`, so also an iPad held sideways) the vertical video is replaced, and not downloaded at all. The hero gets a full-width radial gradient in the colour of the photo's wall (`ellipse 70% 90% at 45% 30%`, `#7f6e5d` → `#7b6a59` at 45% → `#6f5e4e`), and the cut-out figure (`desktop-cutout.webp`, transparent WebP) stands on it with `filter: brightness(1.08)`, the same 8% the background colours already include (change both or neither). Everything except the background stays in the content column: the figure's right edge is the column's right edge, and it always spans the full hero height (hair at the top, hips at the bottom). Its width is the column minus `28rem` for the copy, capped at `89svh`, and the hero's height follows from it (aspect 0.89) instead of `100svh`: 750px from 1180px wide on any screen at least 750px tall, taller if the copy needs it. Its own approved, lighter shade of `rgb(32 24 18)`: 32% → 0 over the top 16% (logo), 38% → 20% → 0 from the bottom up to 55% (copy), 18% → 0 from the left edge to the middle; no shade under the copy block. Copy, button and scroll cue are unchanged. Portrait tablets, phones and narrow windows keep the video and its shades.
- **Editorial split** (`/o-mnie`, treatment pages): text column + photo column on desktop, photo first on mobile. No overlay; the photo fades into the background or sits in a 1px `--line` frame.
- **Map and card** (`/kontakt` only, `AddressSection`): the live Google map right under the header, full width, `18rem` high (`36rem` from 1024px), on a `--section-tint` background while it loads. Below 1024px a white (`--surface`) card starts right under the map, inset by `--section-gutter` (padding `2rem 1.5rem 1.75rem`), without overlapping it, so it never covers Google's attribution at the map's bottom edge. From 1024px the card floats on the map's left, on the content column (`top: 8.5rem`, below Google's place panel; `min-width: 26rem`, padding `2.5rem 2.25rem 2rem`); Google's marker stays right of it. Card: eyebrow "Adres", the address `h1` (§3), then an actions row under a hairline: three equal link cells split by vertical hairlines (`--beige` `1.25rem` icon over an uppercase `0.75rem` / `0.1em` `--foreground` label, at least `2.75rem` high): "Zadzwoń", "Napisz" (Instagram DM), "Trasa" (Google Maps, new tab). Under it, in the column (the standard section padding: `2.5rem`, `3.5rem` from 1024px): "Godziny otwarcia" with "Parking" right under it (gap `1.75rem`), then the contact channels (gap `2.5rem`); from 1024px the two sit side by side (`2fr 3fr`, gap `4rem`). The labels are `h2.heading-text` with a `1rem` `--beige` icon, uppercase `0.75rem`, `0.14em`, `--beige`, weight 500; no circles or borders; text `0.95rem` `--accent`, hours as two columns (days, hours, max `22rem`). The channels have no heading: phone, e-mail and Instagram as `--foreground` links `2.75rem` high in Montserrat 400 sentence case (§3), each with a default-size `--beige` icon (`Phone`, `Mail`, `InstagramIcon`) instead of a label. One hairline sets them apart: above them below 1024px (`padding-top: 1.25rem`), a vertical divider on their left from 1024px (`padding-left: 1.25rem`); no lines between the rows.
- Other pages without a photo (`/zabiegi`, `/galeria`, `/blog`, `/cennik`, legal) start with a plain `.section-shell` and a `.section-heading` holding the `h1`, optionally with breadcrumbs above.

## 8. Interaction states

- **Hover**: colour change to `--beige` (links, text buttons), fill swap (buttons), image zoom (cards). No movement or size change of text and buttons.
- **Focus**: one global rule in `app/globals.css`: `:focus-visible { outline: var(--focus-width) solid var(--focus-color); outline-offset: var(--focus-offset) }` (2px, `--beige`, 3px). Never write an `outline` in a module; set the variables instead:
  - `--focus-color` on a dark container (footer → `--footer-heading`, image viewer → `--section-tint`, buttons on the home hero video → `#fffaf5`). Links take it from `--link-hover-color`, so set it on the link itself, not on a parent.
  - `--focus-offset: -2px`/`-3px` on elements whose outline would overlap a neighbour or get clipped (photo tiles, pager buttons).
  - The only place that draws an outline itself uses the same variables: the before/after slider (outline on the handle, not the hidden range input).
  - Never remove focus without a replacement.
- **Active / current**: same as hover, plus underline (`aria-current="page"`, `aria-pressed="true"`, `aria-selected="true"`, `data-active="true"`).
- **Disabled / empty**: a quiet `--muted` message (`BlogEmptyState`), no greyed-out controls.

## 9. Motion

- Durations: `180ms ease` for colour, background and border; `250ms` for image zoom; `340–450ms` for accordions and carousels; `500–600ms` only for slow blog image zoom.
- Gallery thumbnails may fade-and-rise in on mobile (staggered 70ms); no other entrance animations.
- The only looping animation is the scroll cue of the full-screen home hero (`2.2s` opacity and height pulse). The header's "over the hero" switch is the one `0.3s` colour transition.
- Every transition or animation gets a `@media (prefers-reduced-motion: reduce)` override that removes it.

## 10. Mockups

For agents designing a page or section before implementation (Claude Design, HTML mockups in `docs/design/`):

- Source of truth: `app/globals.css` for values, this file for rules. The "WW Esthe" Design System in Claude is a copy of both for mockups; it is re-synced from the repo and never leads. If they disagree, the repo wins.
- Use **only the tokens in this file**, as CSS variables with the same names as in `globals.css` (`var(--beige)`, `var(--heading-2-size)`), never hex values or new sizes, so the handoff maps 1:1 to the code. Fonts as in §3: Montserrat headings, Geist text.
- Frames: **390** (mobile), **820** (iPad Air, tablet, covers 640–1023) and **1440** (desktop); they are not breakpoints. Show the layout change at each frame.
- Use real Polish copy from `data/` or the client; mark placeholders clearly.
- Use real images from `public/images/`; don't invent stock photos.
- Draw icons from Lucide and name them in the handoff (`GraduationCap`, `Quote`…).
- Show the page with the real header and footer for context, but mark them out of scope unless they are the subject.
- Every handoff (`docs/design/<topic>/HANDOFF.md`) lists: scope, what changes, final copy, which existing components/classes/tokens to reuse, the layout per breakpoint, an acceptance checklist and open questions. Where the mockup needs something this guide does not have, say so explicitly as an open question instead of silently introducing it.
- Delete the handoff folder once the design is implemented; move any unresolved open question to [todo.md](todo.md).

## 11. Known inconsistencies

Existing deviations. Don't copy them into new work; fix them only when asked.

- The warm white `#fffaf5` and the overlay brown `rgba(42, 29, 22, α)` have no tokens; `#fffaf5` overlaps with `--text` `#f7f4ef`.
- The full-screen home hero adds more untokened values (shade brown `rgb(32 24 18)`, eyebrow `#f1e8de`, text shadow `rgb(20 14 10)`, the `h1` `clamp()`, the `0.3s` header switch). This is an approved design exception (5 Dec 2026), kept to that hero.