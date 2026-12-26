# Landing page redesign: "The Wall"

Date: 2026-12-26
Status: design direction and build spec, no source changed yet
Scope: main landing page only (`/`). The eight demo routes under `src/demos/` and their shared shell are not in scope.

## 1. Diagnosis: what reads as "AI generated" today

Screens reviewed: light and dark at 1280x800 and the full-page light capture. The new theme below is a deliberate departure from the old "drafting sheet" brief in `DESIGN_BRIEF.md`, which is now stale for the landing page.

- **Decorative instrumentation with no job.** Ruler ticks are drawn as `::after`/`::before` strips on the header and every section (`site.css` 17-29, 224-237). A graph-paper grid fills the hero (314-323). `DraftingOverlay` prints `X 0842 Y 0310` and `VIEW 1280 x 800`; `DimensionTag` measures blocks (`HERO W ... H ...`). None of it helps a founder decide anything; it is the "technical" costume models add by default.
- **Template chrome.** Every section uses the same tracked mono uppercase label: `STATIC BUILD / REACT + TYPESCRIPT`, `BUILD SPEC`, `06 SERVICES / 01 PARTNER`, `08 PLATES / LIVE ROUTES`, `04 STEPS / ONE SEQUENCE`, `CAPABILITY SHEET` (`Hero.tsx`, `ServiceMatrix.tsx`, `ShowcaseGallery.tsx`, `ProcessTimeline.tsx`, `AboutSpec.tsx`; CSS 345-350, 414-419, 815-820). Slash and middle-dot meta strings, mono labels, and a triple type stack (Archivo, IBM Plex Sans, IBM Plex Mono) are all on the generic-AI list.
- **Single-word highlight in the H1.** "engineering." sits on a Signal yellow block (`.hero__marker`, `site.css` 368-373). Accenting one word is the commonest typographic tell, and safety yellow over graphite is the second cluster (near-black plus one loud accent).
- **Section-template repetition.** Five sections share the same skeleton: h2 left, grey aside right, mono meta, hairline; then four services as identical icon cells, four steps as numbered markers, a spec table, an eight-box card grid. Every block is a recognised landing-page component, so the page reads assembled rather than art-directed.
- **Work framed as cards, and squeezed.** The gallery is the strongest asset, yet it is buried below hero, services and a matrix of boxes. Each plate wears a mock browser bar (`/work/atlas` + "Live preview"), sits in a bordered card, and its iframe renders the demo at only about 300px wide (200% of container, scale .5), so the desktop designs appear as cramped mobile layouts.
- **Yellow square bullets, boxed spec card in the hero, hairline tick timeline, mono footer heads** (`.spec-block`, `.process-list::before`, `.site-footer__heading`). More furniture with no meaning.
- **Copy.** Headline metaphor ("designed like engineering"), "Shipped as fast static sites, not slide decks" (a claim no visitor asked about). It talks about the build instead of showing the work.

## 2. What each skill returned

### Hallmark (partial install)

The install at `~/.agents/skills/hallmark` has only `SKILL.md`: `references/` and `scripts/` are empty, so no theme deal/draw, no scaffold, no `.hallmark` log, no stamp format from `gates.md`, and no `sloplint --render` sweep. Applied by hand: pre-flight, shape, custom direction, the Picks block, the Floor.

The 16 Floor rules that bind this design (all apply):

1. Every colour and font through a token declared in `:root` or a theme block; no literal colour or `font-family` past `tokens.css`.
2. No `transition: all`; never animate `width`, `height`, `top`, `left`.
3. No single italic word inside a roman heading.
4. `overflow-x: clip` on both `html` and `body`; never `hidden`, never `100vw`.
5. Image-bearing grid tracks use `minmax(0, 1fr)`; display heads carry `overflow-wrap: break-word; min-width: 0`.
6. Every interactive element has instant `:focus-visible`.
7. Every animation has a reduced-motion fallback; no content is hidden until JS runs.
8. No invented metric, testimonial, logo wall or case-study count.
9. No eyebrow; no label in tracked capitals or small caps; labels, captions, tags and nav links are the body face, a step smaller, sentence case, untracked.
10. No middle-dot meta strings, no arrows glued to link text, no decorative status dots.
11. No purple-blue gradient, card-in-card, emoji icons or hand-drawn browser window.
12. Hero headline, one sentence and primary action visible at 1280x800 without scrolling.
13. About 80 words on any screen; hero text is headline, one sentence, actions.
14. Container capped and centred; at 1920 the gutters grow, the measure and grids do not.
15. First non-empty line of CSS is the Hallmark stamp, then critique, then waivers.
16. `sloplint --render` before hand-back (unavailable; see limitations).

Also adopted from `SKILL.md`: one primary button style, one container width, one column gap below the hero, one radius per nesting level, two families at most, body 16px or more, heads one weight and one colour, and the hero-first build with one idea per screen.

### ui-ux-pro-max

Run with Python 3.12 and `scripts/search.py`. Design-system queries (`--design-system -p "Studio"`):

| Query and dials | Returned | Verdict |
| --- | --- | --- |
| "independent full-stack developer services technical portfolio landing" | Pattern Scroll-Triggered Storytelling; style Motion-Driven; pure black/white; Archivo + Space Grotesk; scroll reveals, parallax, page transitions | Rejected: motion storytelling fights a proof-first page, black/white repeats the AI cluster, Space Grotesk is Mono's demo face |
| "editorial portfolio gallery live design studio", variance 6, motion 3, density 4 | Same Storytelling pattern and black palette; GSAP scroll reveal `opacity 0, y 12` | Rejected: identical to the first query, scroll reveal is the generic default |
| "brutalist industrial developer portfolio live demos", variance 8, motion 2, density 5 | Pattern FAQ/Documentation Landing (search bar, FAQ accordion); style Brutalism; `#0F172A` + green `#22C55E`; JetBrains Mono + IBM Plex Sans; instant transitions, 0px corners | Rejected: wrong pattern for this product; green-on-slate and mono labels are tells. Kept only "large blocks, bold type" in spirit |

Targeted queries:

- `landing` ("developer services portfolio live work gallery") returned Portfolio Grid: hero, project grid, about, contact; neutral ground lets the work shine; minimal accent. Accepted in substance (order adapted, no masonry, CTA on cards replaced by a plain caption link). Real-time ops, community forum, webinar and horizontal-scroll-journey results were rejected as off-topic or scroll-jacking.
- `style` returned Editorial Grid / Magazine (asymmetric grid, bold sans heading, white space: accepted; drop caps, serif columns and parallax rejected), HUD sci-fi FUI (rejected), Exaggerated Minimalism (scale and whitespace kept; 900 weight and loud accent rejected), Bauhaus and Brutalism (rejected: offset shadows, primary colours, instant everything).
- `typography` returned Minimalist Monochrome Editorial (Playfair, Source Serif, JetBrains Mono tracked caps: rejected), Minimalist Portfolio (Archivo + Space Grotesk: rejected, current and Mono's face), Editorial Classic (Cormorant + Baskerville: rejected, Saffron uses Cormorant), Magazine Style (Bodoni + Public Sans: Public Sans kept for body, Didone rejected), News Editorial (Newsreader + Roboto: Roboto rejected; Newsreader was second choice for display).
- `color` returned four palettes, all rejected: cream `#FFFBEB` + amber (the cream/terracotta cluster), cream + violet, black + `#EC4899` pink, slate + `#059669` green. Principle kept only: neutral ground, one accent, contrast verified by our own numbers.
- `ux` returned keyboard visibility, reduced motion, visible focus, focus not obscured (sticky header needs `scroll-padding-top`), 2px focus perimeter. All accepted; they match the Floor.
- `--stack react` returned focus management, composition over inheritance, generics, stable keys. Accepted: one `LiveFrame` component, `key={demo.slug}`, existing menu Escape/focus return preserved.

### frontend-design

Pass 1 plan (not built): "Studio Paper", bone `#F3EFE6` ground, ink `#141210`, terracotta `#C9553A` accent, Fraunces display + Public Sans, centred hero with one terracotta word, "Start a project →", mono eyebrow labels, three-column rounded preview cards with soft shadows, fade-up reveals, a process strip marked 01 to 04.

Pass 2 review against the AI-tells list: cream + serif + terracotta (tell 1); single accented word; eyebrow labels; mono labels; arrow glued to button; mid-dot meta; identical rounded cards with the same shadow (tell 4); fade-up on every section; fabricated 01 to 04 markers. All removed in the revision: cool Chalk ground, carmine only for interaction, ink CTA, no accent word, left-aligned hero, no mono, no labels, no card chrome or shadow, asymmetric live hang, no entrance motion.

Hallmark dealt 0 themes because its scripts and theme library are absent; the direction below is custom.

## 3. Chosen direction: "The Wall" (theme: Chalk & Carmine)

**Idea:** the landing page is a quiet gallery wall, and the eight live demos are the art. The studio frame is almost colourless and typographically confident; every bit of colour on the page comes from the real working sites hanging on it.

Why it fits: the product's only honest proof is range, one developer who can make eight different worlds work. A loud branded hero competes with that proof; a neutral frame with the live work on the first screen makes the proof the first impression. Achromatic plus one interaction colour suits small-business founders: calm, expensive, not salesy. It differs from the old drafting look by removing grids, rulers, ticks, coordinates, mono labels, yellow and spec cards, and by moving the work from below the fold card grid to a large live hang. It differs from the eight demos: Atlas (SaaS indigo), Pulse (dark cyan dashboard), North Supply (warm catalog), Saffron (dark moody bistro), Mono (black/white cobalt portfolio with preview list), Relay (violet AI chat), Fieldnote (serif editorial magazine), Tempo (athletic cobalt/yellow). None is an achromatic gallery wall of live pages under one serif voice.

**Hallmark Picks block** (hand-written; Hallmark `theme.mjs` deal/draw/scaffold/sloplint and `references/` were unavailable, so `deal: none`, `genre: editorial`, custom shape):

**Hallmark · v2.0.0**
- **Shape** · The Wall, custom shape (scripts absent, no draw), genre editorial · job: start a project; action in header, hero and contact band
- **Theme** · Chalk & Carmine, chosen by hand (no theme library) · cool chalk, ink, one carmine interaction accent, Fraunces 500 + Public Sans
- **Chrome** · nav: wordmark text left, four sentence-case links, theme toggle, one ink CTA · footer: three columns (identity, index, contact) on chalk
- **Hero** · Statement only: H1 across cols 1 to 9, one sentence in cols 1 to 6, two actions; no card, no image, wall starts inside the first screen
- **Signature** · The Wall: all eight demos hung as real live pages at desktop scale (1280x800, scaled to fit), no browser chrome, no cards, plain caption links
- **Sections** · Hero · The Wall (#work) · Services (#services, white band) · Process (#process) · About (#about) · Contact ink band (#contact) · Footer
- **Material** · real: eight live demo routes, config facts (eight demos, responsive from 360px, light and dark, static, no runtime requests, availability, location, email) · pictures: live iframes of the demos only · absent: logos, quotes, metrics, photos
- **Sweep** · not run (sloplint unavailable); builder audits the 16 Floor rules by hand

System portable? Not in this phase; lock only on request.

## 4. Token system

All values live in `src/styles/tokens.css`; light under `:root` (and `:root[data-theme="light"]` if needed), dark under `[data-theme="dark"]`. Keep old names that non-landing CSS still reads (`--color-line`, `--color-muted`, `--color-accent`, `--color-accent-text`, `--color-on-accent`, `--max-width`, `--header-h`, `--z-*`, `--color-bar-*`, `--color-band-*`, `--font-mono`) or update `site.css`/`NotFound` in the same change; nothing in `src/demos/` reads main tokens.

### Palette

Light (Chalk):

| Token | Hex | Role and contrast intent |
| --- | --- | --- |
| `--color-bg` | `#F4F4F1` | Cool chalk ground, deliberately not cream; ink on it is 16.1:1 |
| `--color-surface` | `#FFFFFF` | Services band, frame backing; muted on it is 6.7:1, ink 17.8:1 |
| `--color-text` | `#16181D` | Blue-black ink; primary buttons take this as fill with chalk text (16.1:1) |
| `--color-muted` | `#575C65` | Secondary copy and captions; 6.1:1 on chalk, 6.7:1 on white |
| `--color-line` | `#D7D8D3` | Hairlines and frame borders only, never text |
| `--color-accent` | `#A8104B` | Carmine, interaction only: hover fills, link hover, focus ring; white on it is 7.4:1, on chalk 6.7:1 |
| `--color-accent-text` | `#9A0E45` | Carmine for small text and links; 6.0:1 on chalk |
| `--color-on-accent` | `#FFFFFF` | Text on carmine fills |
| `--color-focus` | `#A8104B` | Focus ring on chalk and white; 6.7:1 |
| `--color-action` / `--color-on-action` | `#16181D` / `#F4F4F1` | Ink button |
| `--color-action-hover` / `--color-on-action-hover` | `#A8104B` / `#FFFFFF` | Hover and active state |

Dark (Graphite, not near-black):

| Token | Hex | Role and contrast intent |
| --- | --- | --- |
| `--color-bg` | `#14161A` | Soft blue-graphite ground |
| `--color-surface` | `#1C1F25` | Raised band and frame backing |
| `--color-text` | `#EFEEE9` | Warm chalk; 15.6:1 on bg, 14.2:1 on surface |
| `--color-muted` | `#A6A9B0` | Secondary copy; 7.7:1 on bg, 7.0:1 on surface |
| `--color-line` | `#30343C` | Hairlines only |
| `--color-accent` | `#F27E9E` | Light carmine; 7.1:1 on bg, 6.5:1 on surface |
| `--color-accent-text` | `#F27E9E` | Links and small accent text on dark; 7.1:1 |
| `--color-on-accent` | `#14161A` | Text on light-carmine fills; 7.1:1 |
| `--color-focus` | `#F27E9E` | Focus ring on dark |
| `--color-action` / `--color-on-action` | `#EFEEE9` / `#14161A` | Chalk button |
| `--color-action-hover` / `--color-on-action-hover` | `#F27E9E` / `#14161A` | Hover and active state |

Ink band tokens, identical in both themes: `--color-band-bg: #16181D`, `--color-band-text: #F4F4F1`, `--color-band-muted: #B9BBC1` (9.25:1 on band), `--color-band-accent: #F27E9E` (8.9:1 on band), `--color-band-on-accent: #16181D`. On the band, primary button = chalk fill with ink text; hover = band accent fill with ink text. Focus ring on the band = `--color-band-accent`.

No yellow, no gradients, no glow, no shadows, no opacity washes. Placeholder while a preview loads: `--color-surface` (light) / `--color-surface` (dark) with the hairline border.

### Typography (two families)

- **Display: Fraunces 500** (`@fontsource/fraunces/500.css`). Headings only: h1, h2, h3, and the footer/index column headings may be Public Sans. All display heads share weight 500, colour `--color-text`, `font-optical-sizing: auto`, tight tracking on h1 only.
- **Body and labels: Public Sans** (`@fontsource/public-sans/400.css`, `/500.css`, `/600.css`). Body, nav, buttons, captions, wordmark, form-free chrome. No mono on the landing page. Drop Archivo and IBM Plex from `main.tsx`; demos import their own fonts.
- Scale: h1 `clamp(2.5rem, 5.8vw, 4.9rem)`, line-height 1.02, letter-spacing -0.015em, max-width 13ch; h2 `clamp(1.9rem, 3.2vw, 2.75rem)`, line-height 1.1, letter-spacing -0.01em; h3 `1.375rem` to `1.5rem`, line-height 1.2; lede 1.25rem/1.5; body 1.0625rem/1.6; small 0.9375rem/1.5; captions 0.875rem/1.45, weight 400 or 500. Buttons and nav 1rem, weight 500/600, sentence case, zero tracking. Body measure 62ch to 68ch.
- All display heads get `overflow-wrap: break-word; min-width: 0; text-wrap: balance`.

### Space, layout, shape, motion

- `--max-width: 1360px`; gutters `clamp(1.25rem, 4vw, 2.5rem)`; one container width everywhere. One column gap below the hero: `--gap: clamp(1.25rem, 2.2vw, 2rem)`.
- Section padding block `clamp(3.5rem, 7vw, 6.5rem)`; card-free space does the separating.
- `--radius: 4px`, applied only to preview frames, buttons, the theme toggle and menu button. No nested radii. No border-radius on sections or labels.
- Borders: 1px `--color-line` only on header bottom, band tops, preview frames, service rows, footer top. No decorative rules between every section.
- Buttons: min-height 44px, padding 0.8rem 1.25rem; hover/active colour transitions 150ms ease. Links: underline with `text-underline-offset: 0.2em`; hover decoration colour carmine.
- Motion: no entrance, scroll, reveal or parallax motion. Only colour and outline transitions (150ms ease) on interactive elements; the wall previews are live but static in scale. `base.css` reduced-motion rule stays; smooth scroll stays behind `prefers-reduced-motion: no-preference`.
- `--focus-ring: 2px solid var(--color-focus)`; `outline-offset: 3px`; instant.

## 5. Page shape

Total section count including footer: seven. Visible copy target: 400 words or fewer outside the iframes, about 70 words on the first screen.

### Wireframes

```
DESKTOP 1280 x 800 (first screen)
+------------------------------------------------------------------+
| Full-stack developer     Services  Work  Process  About  [theme] [Start a project] |
+------------------------------------------------------------------+
|  One developer.                                                  |
|  Working websites.            (Fraunces 500, ink, 2 lines)       |
|                                                                  |
|  I design and build websites, dashboards and small tools        |
|  end to end.                  (muted, max 46ch)                  |
|                                                                  |
|  [ Start a project ]   Try the demos                             |
|                                                                  |
|  Eight live demos                         Every frame is the real |
|  (h2, 1.5rem)                             page, loaded live.     |
|  +----------------------------------+  +------------------------+|
|  | Atlas (live iframe, 7 cols)      |  | Pulse (5 cols)         ||
|  |                                  |  |                        ||
|  +----------------------------------+  +------------------------+|
+------------------------------------------------------------------+
FULL PAGE RHYTHM
[Header] -> [Hero, chalk] -> [The Wall #work, 4 rows x (7/5, 5/7) live frames]
-> [Services #services, white band, heading left + 6 hairline rows right]
-> [Process #process, chalk, heading + 4 columns]
-> [About #about, chalk, h2 + short paragraph + 3 principles]
-> [Contact #contact, ink band, h2 + sentence left, actions right]
-> [Footer, 3 columns + base line]

MOBILE 360 (single column, 16px side padding)
+---------------------------+
| Full-stack dev. [theme] [menu] |
+---------------------------+
| One developer.            |
| Working websites.         |
|                           |
| I design and build...     |
|                           |
| [ Start a project ]       |
| Try the demos             |
|                           |
| Eight live demos          |
| +-----------------------+ |
| | Atlas (16:10 live)    | |
| +-----------------------+ |
| Atlas                     |
| Analytics SaaS landing... |
| Open live demo            |
| ... 7 more stacked ...    |
+---------------------------+
```

### Sections

1. **Header** (sticky, 4rem, chalk/transparent with 1px bottom hairline). Left: wordmark = `siteConfig.brand.name || siteConfig.brand.descriptor`, Public Sans 600 1.0625rem, sentence case, no tracking, no mark or a plain 8px ink square if a mark is wanted. Right: nav links Services, Work, Process, About (1rem, sentence case, 44px targets), ThemeToggle (44x44, 1px hairline border), solid ink CTA labelled `siteConfig.contact.ctaLabel` to `#contact`. Mobile (under 900px): wordmark, theme toggle, 44x44 menu button; existing accessible menu behaviour (aria-expanded, aria-controls, Escape closes and returns focus).
2. **Hero** (`<section aria-labelledby>`, chalk, no background art). H1 "One developer. Working websites." (no accent word, no highlight, no italic). One sentence: "I design and build websites, dashboards and small tools end to end." Actions: primary ink button `siteConfig.contact.ctaLabel` to `#contact`; secondary text link "Try the demos" to `#work`. Nothing else in the hero: no availability (it lives in contact and footer), no spec list, no card, no grid. Padding top `clamp(2rem, 4vw, 3.25rem)`, bottom `clamp(2rem, 3.5vw, 2.75rem)` so the wall's first row lands inside 1280x800.
3. **The Wall** (`#work`, chalk). Slim head: h2 "Eight live demos" (1.75rem to 2rem, Fraunces 500) left and one sentence right, "Every frame is the real page, loaded live. Pick one and open it." No counts in caps, no dimension tags. Then the signature: eight `<article>` cards as one link each, alternating 7/5, 5/7, 7/5, 5/7 column spans on a 12-col grid with `minmax(0, 1fr)` tracks and the single column gap. Frame = 16:10 wrapper, 1px hairline, 4px radius, clipped; inside, the demo iframe laid out at a fixed 1280x800 and scaled to the wrapper width by a small `LiveFrame` component (ResizeObserver sets `--frame-scale`; CSS fallback scale 0.45), `loading="lazy"`, `pointer-events: none`, `tabIndex={-1}`, `aria-hidden="true"`, `title="${name} live preview"`, `src` = `${basePath()}work/${slug}?preview=1`. No browser bar, no "Live preview" chip, no plate border around caption. Caption under the frame, 12px gap: h3 name (Fraunces 500 1.5rem), then one body line: tagline + service, separated by a comma or set on two lines (no middle dot, no pill, no uppercase), then "Open live demo" (Public Sans 600, 0.9375rem, underlined; no arrow) as the visible end of the same link. Link accessible name `Open live demo: ${name}` via `aria-label`. Hover: title underline and frame outline 1px ink (colour change only). Focus-visible: 2px carmine outline around the whole card, offset 4px. Under 860px: single column, all frames full width; still one link per demo, all text visible without hover.
4. **Services** (`#services`, full-bleed `--color-surface` band, hairline top and bottom). Left column (cols 1 to 4): h2 "What I can do for you" and a short sentence below it, "Pick one piece or run the whole path." Right columns (5 to 12): six plain rows separated by 1px hairlines (top border on every row). Each row: h3 service name in col 1 of the row (Fraunces 500 1.375rem) and one sentence in the remaining columns, muted, 16px. No icons, no tags, no matrices, no cards. Keep h3 titles: Web design, Website builds, Dashboards and internal tools, SEO optimization, AI integration, Care and growth. Copy: "A clear look and layout, worked out in the browser at real sizes." / "Fast static sites with clean routes, good metadata and cheap hosting." / "Readable data views that turn everyday noise into decisions." / "Structure, metadata and headings that search engines and people can follow." / "Assistants and automations for real tasks, with clear limits and handoffs." / "After launch: speed, accessibility, hosting and small improvements." Under 860px: heading above, rows stack name over copy.
5. **Process** (`#process`, chalk). h2 "How a project runs" with one sentence under it, "Four steps, one owner, working software visible early." Then four equal columns on desktop (2x2 at tablet, 1 col mobile), each with a 1px top hairline, h3 and two short sentences. No numbers, no boxes, no tick line. Steps and copy: Discover, "A short brief on goals, audience and scope, so we know what done looks like." Design, "Type, colour and layout applied to real screens, reviewed in the browser." Build, "Accessible React and TypeScript, hand-written CSS and local data where it fits." Launch and grow, "Static hosting and a domain, then quiet improvements to speed, SEO and features."
6. **About** (`#about`, chalk, single 8-col measure, generous space above so it reads as a pause). h2 "One person, start to finish." Paragraph: "I design and build websites, dashboards and small tools end to end. One person owns the type, the layout, the code and the launch, so decisions stay consistent and nothing gets lost between design and build." Then a body-face label "How I work" (0.9375rem, weight 600, ink, sentence case) and three plain sentences, no bullets with markers: "Show working software early, then refine it in the browser." / "Prefer static and fast by default; add a server only when a task needs one." / "Make accessibility part of the build, not a cleanup pass." Cut the capability spec table, the mono kicker and the "Every claim" note; move honesty to the footer line "Demo brands and content in the showcase are fictional."
7. **Contact** (`#contact`, full-bleed ink band, ~6rem block padding). Grid: left 7 cols, h2 "Have a project in mind?" (Fraunces 500, chalk, clamp 2.25rem to 3.5rem) and one sentence, "Send a short note about the site, dashboard or feature you need. You will get questions, a clear scope and a next step." (band-muted). Right 5 cols: primary button `mailto:${siteConfig.contact.email}` labelled `siteConfig.contact.ctaLabel` (chalk fill, ink text); below it the email address as an underlined link in chalk; below that two config lines, `siteConfig.availability.status` and `siteConfig.availability.location`, each on its own line in body face 0.9375rem band-muted (no slash, no dot, no dot marker); then small note "Placeholder address until you update src/site.config.ts." in 0.875rem band-muted.
8. **Footer** (chalk, hairline top). Three columns on desktop, stacked on mobile: identity (wordmark, status, location), "Index" (Home, Services, Work, Process, About, Contact, base-aware home anchors when on other routes), "Contact" (email mailto, socials only when `url` is non-empty, `target="_blank" rel="noopener noreferrer"`). Column headings are Public Sans 500 0.9375rem ink, sentence case, not tracked mono. Base line above a hairline, small muted: "Placeholder identity and contact values live in src/site.config.ts." and "Demo brands and content in the showcase are fictional."

### Copy rules for the builder

Sentence case everywhere; no all-caps or small-caps labels; no tracked text; no eyebrows above headings; no middle dots, slashes or pipes joining meta words; no arrows, chevrons or emoji glued to links; no exclamation marks; no em dashes; no invented counts, years, clients, speeds or testimonials; every number on the page must be true in this repo (eight demos, 360px, two themes, static, no runtime requests).

## 6. Component and implementation map

| File | Change |
| --- | --- |
| `src/styles/tokens.css` | Rewrite palette, type tokens, radius, focus, band tokens; keep legacy names listed in section 4 or migrate every reader |
| `src/styles/base.css` | Body 17px Public Sans; add `overflow-x: clip` to `html` and `body`; focus outline uses new token; keep reduced-motion and skip link |
| `src/styles/home.css` (new) | All landing styles; import after `site.css` in `main.tsx` |
| `src/styles/site.css` | Remove landing rules (header, hero, services, showcase, process, about, contact, footer, overlay, dim-tag); keep `.not-found*`, `.button*` or move button styles to `home.css` with 404 equivalents; keep demo shell and demo bar untouched |
| `src/main.tsx` | Replace Archivo / IBM Plex imports with Fraunces 500 and Public Sans 400/500/600; import `home.css` |
| `index.html` | Update `<title>`, og/twitter titles, meta description, both `theme-color` values (`#F4F4F1`, `#14161A`); keep no-flash theme script, favicon link, structured head |
| `src/pages/Home.tsx` | Remove `DraftingOverlay`; new title and description; keep `Header`, `main#main`, sections in new order, `Footer`, `StructuredData` |
| `src/components/Header.tsx` | Text wordmark from config; drop drafting-square `BrandMark` (and footer mark) or replace with plain square; keep nav, menu and skip link; move theme toggle next to menu on mobile |
| `src/components/Hero.tsx` | Replace content per section 5; no refs, no `DimensionTag`, no spec block |
| `src/components/ShowcaseGallery.tsx` | Keep section id `work`, registry order, eight iframes and attributes; new 12-col hang, captions, one link per demo |
| `src/components/LiveFrame.tsx` (new) | Fixed 1280x800 iframe scaled to its wrapper via ResizeObserver and `--frame-scale`; cleanup; test it |
| `src/components/ServiceMatrix.tsx` | Keep filename; remove `ServiceIcon` and tags; new heading and six-row list |
| `src/components/ProcessTimeline.tsx` | Remove numbers; four columns; new copy |
| `src/components/AboutSpec.tsx` | Rename component/export only if convenient; drop capability table and mono kicker; new copy |
| `src/components/ContactBand.tsx` | Ink band layout; keep mailto links from config; availability lines separate |
| `src/components/Footer.tsx` | New classes, plain headings, keep config logic and socials filter |
| `src/components/DraftingOverlay.tsx` and `.test.tsx`, `src/components/DimensionTag.tsx` | Delete (no other imports) |
| `src/components/ThemeToggle.tsx` | Logic unchanged; class styling only |
| `src/components/StructuredData.tsx`, `src/demo-registry.ts`, `src/demos/**`, `DemoShell`, `DemoRoute`, `NotFound` | Unchanged, except audit `NotFound` against removed or renamed CSS classes |
| `DESIGN_BRIEF.md` | Stale after this direction; update in a follow-up, not in the build commit unless asked |

Tests to update and add:

- `tokens.test.ts`: assert new light and dark hexes, `--max-width: 1360px`, focus token, and AA contrast for text/bg, text/surface, muted/bg, muted/surface, accent-text/bg, accent-text/surface, on-accent/accent, action/on-action, and both band pairs.
- `Home.test.tsx`: new H1 "One developer. Working websites."; ids `main`, `services`, `work`, `process`, `about`, `contact`; drop the `.drafting-overlay` assertion; assert no `.drafting-overlay` or `.dim-tag` exists; title and meta description updated; JSON-LD still `ProfessionalService`.
- `Hero.test.tsx`: H1 text, one sentence, "Start a project" to `#contact`, "Try the demos" to `#work`, no fact list required.
- `ShowcaseGallery.test.tsx`: keep 8 links ending at `/work/<slug>` (exactly one per demo, now the whole card), 8 lazy iframes with `?preview=1`, `tabindex="-1"`, `aria-hidden="true"`, no `.plate__bar`; each link name is `Open live demo: <name>`; demos, taglines, services visible.
- `ServiceMatrix.test.tsx`: six h3 titles in order; no icon SVGs; no tag lists; no `.service-tag` elements.
- `ProcessTimeline.test.tsx`: four h3 steps in order; no numeric markers.
- `AboutSpec.test.tsx`: new h2, paragraph, three principles, no capability table.
- `ContactBand.test.tsx`: mailto links from config, CTA text, email visible, status and location both shown.
- `Header.test.tsx`: descriptor wordmark, CTA href, menu toggle/Escape/focus return, skip link to `#main`.
- `Footer.test.tsx`: mailto, socials hidden until URLs set (add a test with a social URL set that renders it), base-aware anchors, status and location, fictional-demo note.
- `ThemeToggle.test.tsx`: unchanged, must still pass.
- New `LiveFrame.test.tsx`: renders iframe with expected src, title and preview attributes; pointer-events off via CSS class presence is enough in jsdom.
- New CSS guard test (optional): read `home.css`, assert no `transition: all`, no `text-transform: uppercase`, no `letter-spacing` on labels, no `100vw`, no `overflow: hidden` on `html`/`body`, and no em dash or en dash characters in landing TSX and CSS files.

## 7. Acceptance criteria and risks

Acceptance:

- `npm test` and `npm run build` pass; no TypeScript errors; no demo test or demo source changed.
- At 1280x800 the H1, sentence, both hero actions are visible without scrolling, and the top of the wall's first row is visible on the same screen. At 360, 768, 1024, 1440 and 1920 there is no horizontal scroll, headline wraps without clipping, nav collapses to the accessible menu under 900px.
- 1920: container stays 1360px centred, gutters grow; wall caption link and all eight demo routes reachable by keyboard in DOM order; skip link works; focus ring is visible on chalk, white, ink band and inside iframes' neighbours.
- Light and dark themes both pass the contrast test; toggle persists in `localStorage` under `studio-theme` with no flash (existing inline script).
- Home contains exactly one H1; headings descend h1, h2, h3 only; no em dashes, tracked caps, mono labels, mid-dot meta, arrows on links, browser chrome, grid backgrounds, ruler ticks, coordinate readouts or yellow anywhere on the landing page.
- The eight iframes carry `?preview=1`, `loading="lazy"`, `aria-hidden="true"`, `tabindex="-1"`, and the whole card navigates to `/work/<slug>`.
- CSS starts (in `tokens.css` or `home.css`) with the manual Hallmark stamp line, then critique and waivers, within the first 40 lines.
- Manual Floor audit list (16 rules) walked and noted; screenshots of light, dark, 1280x800 and 360 taken as evidence.

Risks and limitations:

- **Hallmark partial install:** `references/`, `theme.mjs`, `sloplint.mjs`, `gates.md` unavailable, so the deal, scaffold, log and automated sweep were not run and the stamp format is manual. A later full install should re-run sloplint and may flag label or copy details.
- **No-JS floor rule:** the app is a client-rendered SPA, so nothing renders without scripting; this design adds no JS-gated visibility (no hidden-until-revealed blocks), which is the most a landing redesign can do. A `<noscript>` fallback in `index.html` would be a separate improvement.
- **Iframe weight:** scaling eight iframes at 1280px wide renders each demo's desktop layout, heavier than today's ~300px layouts. Keep lazy loading, add `content-visibility: auto` with intrinsic size on wall items, and fall back to the old 200% scale if low-end devices stutter in testing.
- **Shared CSS:** removing landing rules from `site.css` can break `NotFound` and the demo bar, which reuse `.button`, `.not-found`, `--font-mono`, `--color-bar-*`. Check every removal with grep before deleting; keep the demo shell block byte-identical.
- **Fonts:** Fraunces 500 and Public Sans add four self-hosted files; no network requests. North Supply uses Fraunces 600/700 and Fieldnote uses Public Sans, but no demo pairs them, and all demo fonts are scoped.
- **Assets out of scope:** `public/favicon.svg` and `public/og-image.svg` still carry the old yellow drafting mark; update them after this landing page ships or social previews will show the old look.
- **Stale brief:** `DESIGN_BRIEF.md` and the old spec describe the drafting direction; flag to the owner and update once the new landing is approved.
