---
name: Sergi Rivero
description: Dark, precise engineer portfolio where shipped outcomes carry every section.
colors:
  ground: "#08090a"
  surface: "#0f1011"
  surface-raised: "#151618"
  surface-high: "#1c1d20"
  hairline: "rgb(255 255 255 / 0.07)"
  hairline-strong: "rgb(255 255 255 / 0.12)"
  ink: "#f7f8f8"
  ink-2: "#a4a8b0"
  ink-3: "#7d828a"
  accent: "#9aa9ff"
  accent-strong: "#c2cbff"
typography:
  display:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 6.2vw, 4.75rem)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.038em"
  headline:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3rem)"
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: "-0.032em"
  statement:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.6rem, 3.4vw, 2.5rem)"
    fontWeight: 500
    lineHeight: 1.22
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 2.2vw, 1.75rem)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.022em"
  lead:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.625
    fontFeature: "\"ss01\", \"ss03\""
  body:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.625
    fontFeature: "\"ss01\", \"ss03\""
  small:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.375
  mono:
    fontFamily: "Geist Mono Variable, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    letterSpacing: "-0.01em"
    fontFeature: "\"tnum\""
rounded:
  focus: "6px"
  frame: "0.9rem"
  strip: "1rem"
  panel: "1.25rem"
  portrait: "1.4rem"
  pill: "999px"
spacing:
  gutter-mobile: "1.25rem"
  gutter-desktop: "2.5rem"
  container: "72rem"
  section: "clamp(4.5rem, 9vw, 7rem)"
  section-head-gap: "3.5rem"
  row: "1.75rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    rounded: "{rounded.pill}"
    padding: "0 1.25rem"
    height: "2.75rem"
  button-primary-hover:
    backgroundColor: "#ffffff"
  button-ghost:
    backgroundColor: "rgb(255 255 255 / 0.03)"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 1.25rem"
    height: "2.75rem"
  button-ghost-hover:
    backgroundColor: "rgb(255 255 255 / 0.07)"
  button-sm:
    rounded: "{rounded.pill}"
    padding: "0 0.95rem"
    height: "2.25rem"
  nav-pill:
    backgroundColor: "rgb(255 255 255 / 0.025)"
    rounded: "{rounded.pill}"
    padding: "4px"
  nav-link:
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    padding: "0 0.875rem"
    height: "2rem"
  nav-link-active:
    backgroundColor: "rgb(255 255 255 / 0.07)"
    textColor: "{colors.ink}"
  panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.panel}"
    padding: "0.5rem"
  screenshot-frame:
    backgroundColor: "{colors.surface-raised}"
    rounded: "{rounded.frame}"
  process-node:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink-3}"
    rounded: "{rounded.pill}"
    size: "1.75rem"
  process-node-lit:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ground}"
---

# Design System: Sergi Rivero

## Overview

**Creative North Star: "The Shipping Ledger"**

A dark, precise engineer portfolio played straight and finished hard. The category standard (Linear, rauno.me, emilkowal.ski) is the commitment; distinction comes from finish, not from novelty. Every section is a line in a ledger of shipped work: outcome first, source attached, stack in small type underneath.

The ground is near-black and quiet. Surfaces are lifted by 1px white-alpha hairlines and a faint inner top highlight rather than shadows. A single cool periwinkle accent marks outcomes, live status and focus, and nothing else. Light enters once, as a soft overhead beam behind the hero portrait, and returns faintly under the closing contact.

The build refuses template noise: no eyebrow labels or section numbers, no grain overlay, no magnetic or shimmer gimmicks, no big-number hero row, no neon edges.

**Key Characteristics:**
- Near-black ground, hairline-lifted surfaces, no structural shadows.
- One accent, reserved for outcomes, live status, the process rail and focus.
- Geist for everything; Geist Mono only for dates, figures, email and step numbers.
- Pill controls 36 to 44px tall; panels at 20px radius with inner screenshot frames.
- Motion is one focal entrance, one quiet reveal, and short choreographies that play once when a slide is shown (process rail, About paragraph).

## Colors

A monochrome near-black scale with three ink steps and a single cool periwinkle accent.

### Primary
- **Periwinkle Outcome** (#9aa9ff): project impact lines, the live dot, lit process nodes, focus outline, caret and selection tint (35% mix). Never on body copy, headings or decoration.
- **Periwinkle Highlight** (#c2cbff): only as the far end of the process rail gradient and inside the hero beam.

### Neutral
- **Ground** (#08090a): page background, process nodes, header scrim (at 72% alpha) and mobile sheet (94%).
- **Surface** (#0f1011): panels (project cards, portrait frame).
- **Surface Raised** (#151618): screenshot frame fill behind project images.
- **Surface High** (#1c1d20): scrollbar thumb only.
- **Hairline** (rgb(255 255 255 / 0.07)): section top borders, row dividers, panel borders, nav pill border.
- **Hairline Strong** (rgb(255 255 255 / 0.12)): ghost button border, process rail and node rings, menu toggle.
- **Ink** (#f7f8f8): headings, names, primary button fill.
- **Ink 2** (#a4a8b0): body copy, descriptions, nav links at rest.
- **Ink 3** (#7d828a): tertiary metadata: stack lists, locations, sources, captions, footer.

### Named Rules
**The One Accent Rule.** Periwinkle appears only where something was achieved, is live, or has focus. If a periwinkle element is neither an outcome, a status nor a focus state, it is wrong.

**The Hairline Rule.** Depth comes from 1px white-alpha borders and surface steps, never from a darker drop shadow under a card.

## Typography

**Display and Body Font:** Geist Variable (ui-sans-serif, system-ui fallback), with stylistic sets ss01 and ss03 on the body. One family at several weights reads as one voice.
**Mono Font:** Geist Mono Variable (ui-monospace, SF Mono, Menlo), via the `.num` utility with tabular numerals: dates, years, metric values, step numbers, the email.

### Hierarchy
- **Display** (500, clamp(2.6rem, 6.2vw, 4.75rem), 1.02, -0.038em): hero role and the closing contact headline. The hero stack sits directly beneath the role at Title size.
- **Headline** (500, clamp(2rem, 4vw, 3rem), 1.06, -0.032em): section headings via SectionHeading.
- **Statement** (500, clamp(1.6rem, 3.4vw, 2.5rem), 1.22, -0.03em): the About read-along paragraph only.
- **Title** (500, clamp(1.375rem, 2.2vw, 1.75rem), 1.15, -0.022em): project names.
- **Lead** (400, 1.0625rem, relaxed): hero subcopy, section descriptions, project impact line (at 500 in accent). Steps up to 1.125rem at md for hero and contact.
- **Body** (400, 0.9375rem, relaxed): project descriptions, experience summaries, process step detail, stack skills.
- **Small** (400, 0.8125rem): metadata lines, captions, footer.
- **Sub-heads** (500, 1.0625 to 1.125rem, -0.02em): process step titles and experience company names; plain sentence case, never uppercase tracked labels.

### Named Rules
**The Sentence Case Rule.** No uppercase tracked labels anywhere. Hierarchy comes from size, weight and ink step.

**The Mono Means Measured Rule.** Mono is for things that are counted or dated. Prose is never mono.

## Layout

A centred page container (max 72rem) with 1.25rem gutters, 2.5rem from 768px. The page is a deck of seven slides: hero, one per shipped project (the last also offering an Other projects disclosure), experience with the stack beside it, method, and about with contact. Every slide is at least one screen tall (100svh) with its content centred. On large screens (1024px wide and 600px tall) the slides stack: each is sticky, the next slides up over it, and the covered one scales to 94%, rounds to 1.75rem and dims under a 60% black veil, all driven by one --cover value per frame. A slide taller than the screen sticks with its bottom edge (--stick) so it reads to the end first. Arrow keys, Page Up/Down and the HUD buttons move a whole slide; in-page links land on the slide holding their target; snapping uses plain markers at slide starts (proximity). Deck slides pad 4rem + clamp(1rem, 3vh, 2.5rem) on top and 5rem at the bottom to clear the HUD; at 1440×900 every slide fits exactly. Under reduced motion the slides do not stack but the keys and HUD still step. Below lg the slides flow normally with proximity snapping, and below 520px of height snapping is off.

The hero and split section headings sit on a 12-column grid at lg: copy over 7 columns, the counterpart (portrait or note) over 5, right-aligned. Section heads sit 3.5rem above their content (4 to 5rem at md).

Lists are ledgers, not card grids: experience rows use a 12rem date column beside the content; stack groups use an 11rem area column beside the middot-joined skills, two groups per row at lg. Experience and stack share one slide: the ledger over 7 columns (9.5rem mono date column, company · role on one line, summary, areas as a middot line), the stack over 5 as area · caption rows with middot skills.

Breakpoints are Tailwind defaults (sm 640, md 768, lg 1024). Anchored sections carry a 6rem scroll margin for the fixed header.

## Elevation & Depth

Flat with tonal layering. Panels step from Ground to Surface, carry a Hairline border and an inner top highlight; screenshots sit in a Surface Raised frame with an inset white ring at 6%.

**Shadow Vocabulary**
- `inset 0 1px 0 0 rgb(255 255 255 / 0.04)`: panel top highlight.
- `inset 0 1px 0 rgb(255 255 255 / 0.05)`: active nav indicator.
- `inset 0 1px 0 rgb(255 255 255 / 0.05), 0 40px 80px -40px rgb(0 0 0 / 0.8)`: hero portrait frame only; the single ambient drop in the system.

The header turns into a translucent Ground scrim (72%) with `saturate(160%) blur(14px)` and a hairline bottom border once scrolled.

### Named Rules
**The One Beam Rule.** Light is a soft radial periwinkle beam from overhead at the hero and a fainter one rising under the contact. No glows on edges, buttons or cards.

## Shapes

Two radii families. Controls are full pills (999px): buttons, nav, chips, nodes, language switch. Containers are generously rounded: panels at 1.25rem, the portrait frame at 1.4rem, inner screenshot and portrait images at 0.9rem so inner corners nest inside the panel's 0.5rem padding. Focus rings round to 6px.

Dividers are full-width 1px hairlines. Lists inside text use middots (" · "), never tag pills.

## Components

### Buttons
Quiet pills that press. Height 2.75rem (2.25rem small), 1.25rem inline padding, 0.9375rem/500 label.
- **Primary:** Ink fill, Ground text; hover goes pure white. Used for the main action of a block (View work, Get in touch, copy email).
- **Ghost:** 3% white fill with Hairline Strong border; hover raises fill to 7% and border to 18%. External links and secondary actions.
- **States:** active scales to 0.97 over 120ms; trailing arrows nudge 2px (diagonal arrows 1.5px up-right) on hover; focus is the global 2px periwinkle outline offset 3px.

### Hero
The role, Java and Spring Boot, and the two actions are visible from the first paint. View work is primary and Download CV is secondary. The teamwork tagline is readable immediately. Only the portrait animates on arrival.

### Navigation
A centred floating pill (4px padding, Hairline border, 2.5% fill) holding 2rem-tall links in Ink 2. A single indicator (7% white, inner highlight) slides between links via transform and width over 380ms. Right side: language switch (36px round, Ink 2) and a small primary "Get in touch". Mobile: a 36px hairline toggle whose bars cross into an X, opening a full-height blurred sheet with 1.75rem/500 links separated by hairlines, staggered in at 35ms.

### Deck HUD
Fixed bottom-right from lg (and 600px of height): a hairline pill on 82% Surface with blur holding the counter ("03 / 07", mono, Ink with Ink 3 total), the slide label in Small Ink 2 (the product name on work slides), and two 32px round previous/next buttons. It fades away once the footer is in view. A 2px accent-gradient progress bar runs along the very top of the viewport at every size.

### Project Slide (signature)
Lead with the product name and one line about the work. Put the result underneath. Numeric results use the accent at clamp(3rem, 7vw, 5.5rem) and count up once when shown. Keep estimates identified in their captions. The case disclosure holds the company, role, technical detail, and external links. On large screens the copy takes five columns and the edge-bleed screenshot takes seven. Alternate sides. On phones the screenshot comes first in a horizontal carousel with a swipe hint and pager dots.

### Section Heading
Two variants. **Split:** headline over 7 columns with the note at bottom-right over 5 (Work, Experience). **Stacked:** headline with the note beneath, max 42rem (Process, Stack). No kicker above either.

### Ledger Rows
Experience rows show a mono date range, company, role, and one contribution. The stack groups a short selection of technologies under Backend, Frontend, and Data and delivery.

### Process Rail
Four steps on a 1px Hairline Strong rail (vertical on mobile, horizontal from md) that draws with an accent gradient (1.5s, in-out) once its slide is shown, the nodes filling accent one after another 360ms apart; under reduced motion it renders filled.

### Copy Email
A primary pill showing the email in mono; on click its face crossfades (with 6px lift and 3px blur) to a drawn check and "Copied", announced to a polite live region.

## Do's and Don'ts

### Do:
- **Do** lift surfaces with a 1px rgb(255 255 255 / 0.07) border and an inset top highlight, not a drop shadow.
- **Do** reserve #9aa9ff for outcomes, live status, the process rail and focus.
- **Do** set numbers, dates, years and the email in Geist Mono with tabular numerals.
- **Do** keep every project result with its product and identify estimates in the caption.
- **Do** keep controls as full pills between 2.25rem and 2.75rem tall, pressing to scale 0.97.
- **Do** join stacks, skills and areas as middot text in Small Ink 3.
- **Do** use the `cubic-bezier(0.16, 1, 0.3, 1)` ease-out for every UI transition, and gate pre-animation states behind `html.motion` so no-JS and reduced-motion visitors see final content.

### Don't:
- **Don't** add eyebrow labels, kickers or section numbers above headings.
- **Don't** add grain or noise overlays, neon edge glows, magnetic buttons or shimmer effects.
- **Don't** use the accent on headings, body copy or decorative fills.
- **Don't** render lists of technologies as tag pills or badge clouds.
- **Don't** repeat project numbers on the hero.
- **Don't** run continuous loops beyond the live-dot ring, and stop it when offscreen.
- **Don't** introduce a light theme or a second accent hue.
