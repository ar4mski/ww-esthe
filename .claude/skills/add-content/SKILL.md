---
name: add-content
description: Add a new treatment, blog post, gallery photo or Open Graph (link preview) image to the WW-ESTHE site. Use when the task adds or replaces site content rather than changing code.
---

# Adding content

Other data (contact details, FAQ, legal texts) is listed in the README, "Editing content". For voice and the rules on treatment content, use the `write-site-copy` skill before writing any copy.

## New treatment

1. Add an object to the `treatments` array in `data/treatments.ts` (use the existing treatments as a template). The `slug` becomes the address `/zabiegi/<slug>`.
2. Put the cover in `public/images/treatments/<slug>/cover.jpg` and run `npm run optimize-images` (it scales it to at most 2400 px, sets JPEG quality 82 and sRGB, and removes EXIF/GPS metadata; see the header of `scripts/optimize-images.mjs`) and add it to `treatmentImages` in the same file. Without an entry the treatment gets `heroes/fallback.jpg`.
3. Prepare the Open Graph image: `public/images/og/treatments/<slug>/cover.jpg` (see "Open Graph image" below).
4. Optional: extra photos in `data/treatment-showcase.ts`, a gallery link in `galleryLinks` (`app/zabiegi/[slug]/page.tsx`), a price in the price list.
5. Run `npm run build` and check the page.

## New blog post

Posts live in the private `ww-esthe-content` repository, not here (see the README, "Blog content").

1. Create a folder `blog/<slug>/` in `ww-esthe-content` with the post in `article.mdx`; the folder name becomes the address `/blog/<slug>`. The frontmatter template and writing rules are in that repository's README; `category` must match a label from `blogCategories` in `data/blog.ts`.
2. Cover: put it in the post's folder as `cover.jpg` and set `coverImage: "/images/blog/<slug>/cover.jpg"`. Every post has its own photo, not used anywhere else on the site. The cover is a horizontal 3:2 crop (at most 1800×1200, sRGB, no EXIF, JPEG quality about 82): cards and the article header crop it further to 5:3, 4:3 and 5:4 around the centre, so keep the subject in the middle.
3. Open Graph image: `blog/<slug>/og.jpg` next to the cover, a 1200×630 crop (see "Open Graph image" below). `npm run content:pull` puts it where `getOgImage` looks for it (`/images/og/blog/<slug>/cover.jpg`).
4. In this repository run `npm run content:pull` and `npm run build`; invalid frontmatter aborts the build with a readable message. Posts dated in the future are not copied at all, so their frontmatter is validated only by the first build on their date; to check a scheduled post earlier, temporarily set its `date` to today locally.
5. Push to `master` in `ww-esthe-content`; the site rebuilds automatically.

## Open Graph image

A link preview (Facebook, Messenger, WhatsApp, LinkedIn) has a 1.91:1 aspect ratio and the covers are vertical, so every cover used as `og:image` has a hand-cropped 1200×630 copy.

- **Path:** the same as the source, with `og/` after `images/`, e.g. `/images/treatments/modelowanie-ust/cover.jpg` → `/images/og/treatments/modelowanie-ust/cover.jpg`. Exception: `og/heroes/fallback.jpg` is a brow crop of the fallback cover that a treatment without its own photo gets.
- **Crop:** a page about lips → lips, about brows → brows, when it is hard to tell → face.
- **No crop:** the page gets the default image (`siteConfig.defaultOgImage`) and the build prints the warning `Missing Open Graph image …`. Logic: `getOgImage` in `data/page-metadata.ts`; the same crop goes into the JSON-LD (`Service`, `BlogPosting`) next to the vertical cover.

Cropping (requires `ffmpeg`, `brew install ffmpeg`):

```sh
# W = width of the crop in source px, X and Y = top-left corner of the crop.
# The crop height is computed automatically (W × 630 / 1200).
ffmpeg -i public/images/<path>.jpg \
  -vf "crop=W:W*630/1200:X:Y,scale=1200:630:flags=lanczos" \
  -q:v 4 public/images/og/<path>.jpg
```

- Source dimensions: `ffprobe -v error -show_entries stream=width,height -of csv=p=0 <file>`.
- Full width of a vertical photo: `W` = source width, `X` = 0, pick `Y` so that the subject is in the middle of the strip.
- A tighter crop (e.g. just the brows): a smaller `W`; below about 800 px the image is noticeably upscaled.
- The result should be 30–80 KB. Check it visually before committing.

## Gallery photo

Put it in `public/images/gallery/<category>/`, run `npm run optimize-images` and register it in `components/gallery-grid/gallery-items.ts`.
