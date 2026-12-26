# Design Brief: studio-site (full-stack services showcase)

Updated: 2026-12-23

## Subject
A nameless, unbranded marketing site for independent full-stack developer services: web design, website building, dashboards, SEO, AI integration and adjacent offers. It includes a showcase gallery of eight live mini-sites, each a working demo of a different design and capability.

## Audience
Small businesses, founders and teams looking for one person who can design and build a website, dashboard, online store, booking flow or AI feature. They judge by looking at real work, so the showcase does the selling.

## One job
Convince a visitor within the first screen that this developer designs and ships polished, working products, then let them explore live demos and get in touch.

## Direction
A precision drafting sheet brought to life: full-bleed sections, hairline rules with ruler ticks, oversized tight Archivo headlines, IBM Plex Mono only for real technical annotations, and one safety-yellow accent over paper (light) and graphite (dark) themes.

## Palette
Light (paper):
- `#F2F4F2` page background (paper)
- `#FFFFFF` raised surface
- `#12161A` primary text (ink)
- `#59636D` secondary text (steel)
- `#D5DAD6` hairline rules and grid
- `#F5C400` Signal yellow accent fill (buttons, markers, highlights; ink text on it)
- `#8A6D00` accent text on paper (small labels, links)
Dark (graphite):
- `#0F1317` page background (graphite)
- `#171D23` raised panel
- `#E8EAE6` primary text (chalk)
- `#94A0AA` secondary text
- `#2A333B` hairline rules and grid
- `#F5C400` Signal yellow accent fill (graphite text on it)

## Type
- Display: Archivo, weights 600-800, tight tracking (-0.03em), line-height 0.95-1.05, hero clamp(3.5rem, 9vw, 8rem)
- Body: IBM Plex Sans, 400/500/600, 17-18px, line-height 1.6, measure about 68ch
- Annotations: IBM Plex Mono, weight 500, 12-14px, only for real specs, dimensions, coordinates and metadata
- Scale: 12/14 meta, 16/18 body, 24/28 h3, 40/48 h2, hero clamp above
- All fonts self-hosted via @fontsource packages, no external font CDN

## Layout
Full-bleed sections stacked and divided by 1px hairline rules carrying ruler tick marks, on a measured 12-column fluid grid with a wide inner max width. Sticky hairline header with placeholder mark, section nav, theme toggle and CTA.

```
[ mark ]   Services  Work  Process  About        [theme]  Start a project
ruler ticks -------------------------------------------------------------
FULL-STACK DEVELOPMENT,                  spec block: stack, speed, a11y
DESIGNED LIKE ENGINEERING.               (mono annotations, real values)
[full-bleed hero, drafting grid, headline breaks grid once]
-------------------------------------------------------------------------
Services      six cells in a hairline matrix
Showcase      full-bleed gallery of eight live demo plates
Process       four-step timeline with dimension marks
About         spec sheet with capabilities and principles
Contact       full-bleed CTA band: Start a project
Footer        sitemap, socials, small print
```

## Principles
1. Nothing decorative without meaning: annotations, ticks and dimensions label real values.
2. Type carries the weight: oversized tight display against calm body text; mono stays rare.
3. Full-bleed and measured: backgrounds run edge to edge on a strict grid.
4. Precise motion only: line-draw and tick reveals, nothing bouncy; prefers-reduced-motion respected.
5. Both themes are first-class: persisted toggle, no flash of wrong theme.

## Memorable element
The measured page: live viewport rulers and a mono pointer coordinate readout, with dimension callouts on key blocks that redraw on resize (static for reduced motion), plus eight complete alternate design worlds behind one click.

## Content
All copy is written during the build. Contact details are placeholders in `src/site.config.ts` (email, socials, availability, location). No invented brand name: the header mark and name come from config. No stock photos; artwork is self-contained SVG/CSS.

## Constraints
- Vite + React + TypeScript static SPA, plain CSS tokens per area, self-hosted fonts, hand-built SVG charts
- Static build deployable free to GitHub Pages: subpath-safe base, SPA 404 fallback, no server, no secrets
- Demos: Atlas, Pulse, North Supply, Saffron, Mono, Relay, Fieldnote, Tempo. Each under /work/<slug> with its own visual world and working interactions
- Responsive from 360px, visible keyboard focus, AA contrast, reduced motion, light and dark themes
- No em dashes anywhere in copy or code
- Brand, contact and domain values in one config file; README covers rebrand and adding a custom domain

## Avoid
Cream + serif + terracotta; acid green or vermilion on near-black; rounded SaaS card stacks with soft shadows; all-caps eyebrows on every section; fake 01/02/03 markers; mono labels and arrows on every link; decorative gradients; fade-and-slide-up on every section; stock photos.

## Constraint card
Card 8 Surface: no rounded cards, no drop shadows; hairlines, spacing and type make hierarchy. Card 6 Grid: visible drafting grid, and the hero headline breaks it once.

## Decisions and assumptions
- 2026-12-23: User chose: client deliverable for their business, technical and industrial, immersive and full-bleed, both themes, type and references delegated to the builder. User approved the plan, the 8-demo lineup, GitHub Pages hosting, and AI-written copy with placeholder contact details in one config file.
- 2026-12-23: Project folder `studio-site` under the workspace root as its own git repo. The chat session stays in the workspace root.
- 2026-12-23: Contact placeholder is `hello@example.com` in `src/site.config.ts`; all outward actions (push, deploy) wait for a separate confirmation.
