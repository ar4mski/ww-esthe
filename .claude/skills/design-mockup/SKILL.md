---
name: design-mockup
description: Rules for designing a WW-ESTHE page or section before implementation (Claude Design, HTML mockups, handoff files in docs/design/). Use when asked for a mockup, a design proposal or a handoff.
---

# Mockups and handoffs

Read `docs/style-guide.md` first. Handoffs live in `docs/design/<topic>/`, which is gitignored: they are working files, not documentation. Implement them with `/implement-handoff`.

- Source of truth: `app/globals.css` for values, the style guide for rules. The "WW Esthe" Design System in Claude is a copy of both for mockups; it is re-synced from the repo and never leads. If they disagree, the repo wins.
- Use **only the tokens from the style guide**, as CSS variables with the same names as in `globals.css` (`var(--beige)`, `var(--heading-2-size)`), never hex values or new sizes, so the handoff maps 1:1 to the code. Fonts: Montserrat headings, Geist text.
- Frames: **390** (mobile), **820** (iPad Air, tablet, covers 640–1023) and **1440** (desktop); they are not breakpoints. Show the layout change at each frame.
- Use real Polish copy from `data/` or the client; mark placeholders clearly.
- Use real images from `public/images/`; don't invent stock photos.
- Draw icons from Lucide and name them in the handoff (`GraduationCap`, `Quote`…).
- Show the page with the real header and footer for context, but mark them out of scope unless they are the subject.
- Every handoff (`docs/design/<topic>/HANDOFF.md`) lists: scope, what changes, final copy, which existing components/classes/tokens to reuse, the layout per breakpoint, an acceptance checklist and open questions. Where the mockup needs something the style guide does not have, say so explicitly as an open question instead of silently introducing it.
- Once the design is implemented, delete the handoff folder and report any unresolved open question in the summary.
