---
name: design-mockup
description: Rules for designing a WW-ESTHE page or section as a mockup artifact and implementing it. Use when asked for a mockup, a design proposal, or to build a page from an approved mockup.
---

# Mockups

Read `docs/style-guide.md` first. A mockup is an artifact (Claude Design canvas or HTML page); the mockup and its comments are the only record of the design. Record every decision made in conversation as a comment or annotation on the mockup, so a later session can implement it without the conversation.

## Designing

- Source of truth: `app/globals.css` for values, the style guide for rules. The "WW Esthe" Design System in Claude is a copy of both for mockups; it is re-synced from the repo and never leads. If they disagree, the repo wins.
- Use **only the tokens from the style guide**, as CSS variables with the same names as in `globals.css` (`var(--beige)`, `var(--heading-2-size)`), never hex values or new sizes, so the mockup maps 1:1 to the code. Fonts: Montserrat headings, Geist text.
- Frames: **390** (mobile), **820** (iPad Air, tablet, covers 640–1023) and **1440** (desktop); they are not breakpoints. Show the layout change at each frame.
- Use real Polish copy from `data/` or the client; mark placeholders clearly.
- Use real images from `public/images/`; don't invent stock photos.
- Draw icons from Lucide and label them on the mockup (`GraduationCap`, `Quote`…).
- Show the page with the real header and footer for context, but mark them out of scope unless they are the subject.
- Where the mockup needs something the style guide does not have (a new token, size or pattern), call it out on the mockup as an open question instead of silently introducing it.

## Implementing

1. Re-read the mockup with its comments and annotations, the style guide and the components it touches. Name the components to reuse, the new ones (location per `AGENTS.md`), the data to add to `data/` and any conflict with the style guide. Wait for approval before writing code if the change adds a component, a token or a global class, or touches more than one section.
2. Implement. Content goes to `data/`, not into components.
3. Run `npm run build` and fix all errors.
4. Start the dev server if it is not running. With `playwright-cli`, screenshot the changed pages at 390, 820 and 1440 px and at the breakpoint edges 375, 640 and 1024 px. Compare the first three with the mockup frames; check all six for layout, spacing, text wrapping, no horizontal scroll and visible focus states. Fix and re-check.
5. Review the diff against `AGENTS.md`. Update `docs/style-guide.md` only if you added or changed a token, a global class or a shared component.
6. Summarize what was done, deviations from the mockup and why, and open questions. Leave the open questions as comments on the mockup too. Don't write any of this to files in the repository; put a non-obvious "why" in a code comment next to the code.
