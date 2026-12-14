---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/es/index.astro"]
---

# Surface brief: home (EN `/`, ES `/es/`)

Mode: Experience (portfolio), read as Persuade for recruiters: the work leads, contact is one click away.
Audience: recruiters and hiring managers for Senior Backend / Java roles; 30-second skim.
Job: prove seniority with shipped outcomes, then convert to email / LinkedIn / CV.
Proof on hand: Würth PPE (+60% estimated operational efficiency, stores), Bohemi40 (+80% new customers in the 12 months after launch), Better Screenshoot (Homebrew, Raycast), and the Air Europa frontend rebuild (leadership).
Constraints: bilingual parity, reduced motion, no-JS visible content, real data only.
Quality bar: Linear.app; rauno.me; emilkowal.ski.

## Direction contract

THESIS: The category standard played straight and finished hard: a dark, precise engineer portfolio where proof (shipped outcomes) carries every section. Refuses the template's noise: no eyebrow labels, no section numbers, no noise overlay, no magnetic/shimmer gimmicks, no big-number hero row.

OWN-WORLD: Near-black ground (#08090a) with surfaces lifted by 1px white-alpha hairlines and inner top highlights, not shadows. Ink #f7f8f8 / secondary #8a8f98 / tertiary #62666d. One cool accent (periwinkle blue) used only for outcomes and focus. Geist for everything, tight display tracking; Geist Mono only for dates, figures and measurements. Light comes from one soft overhead beam on the hero, never neon edges. Controls are 36-44px pills with hairline borders.

STORY: The hero gives the role, the technical focus, and how Sergi contributes to a team. Then show three projects, experience and stack, teamwork, and contact. Each project pairs a short contribution and outcome with an expandable case.

FIRST VIEWPORT: Floating nav, language switch and contact. The hero pairs role, team positioning and View work / Download CV with the portrait; all text and actions are readable from first paint.

FORM: canon (category standard), chosen by the user in round 3 of the direction roll (bolder register); seed:0b50a01ca579028a.

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

## Motion thesis
- Focal: a short portrait entrance; the hero copy appears immediately.
- Scroll-linked meaning: process rail fills as you read the four steps; about paragraph brightens word by word as it is read.
- Continuity: nav active pill slides between links (FLIP via transform); case study disclosure animates height with grid-rows.
- Feedback: email copy button morphs label to "Copied" with check; buttons press to scale .97 at 100ms.
- Reveals: one quiet reveal (opacity + 8px + 4px blur, 600ms) for section heads and work frames only, played once. Work screenshots unmask with clip-path inset.
- Budget: no smooth-scroll hijack (Lenis removed), no continuous loops except the 2s "current" dot which stops offscreen; blur limited to small text runs.
- Reduced motion: no transforms or blur; opacity-only fades at 150ms; scroll-linked effects render final state.
