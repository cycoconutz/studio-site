# Design: Full-stack services and showcase site (studio-site)

Date: 2026-12-23
Status: Approved plan (user approved direction, approach A, 8-demo lineup, GitHub Pages, AI-written copy with placeholder contact details).

## 1. Intent and why

The owner offers full-stack developer services and needs a polished website that sells those services by showing real, working work. Visitors (small businesses, founders, teams) should quickly see design range and engineering depth, explore live demos, and reach out. The site stays nameless and unbranded for now, is free to host, and must be cheap to rename and attach to a custom domain later.

## 2. Goals

1. A single-page marketing home with full-bleed sections that communicates services, process, credibility and contact.
2. A showcase collection of eight distinct, fully designed and interactive mini-sites under `/work/<slug>`, each demonstrating a service: SaaS landing, dashboard, storefront, restaurant site, portfolio, AI chat, SEO content site, booking app.
3. Complete light and dark themes with a persisted toggle.
4. All brand, contact, availability and domain values in one config module so rebranding is one file.
5. Free static hosting on GitHub Pages: subpath-safe base path, SPA deep-link fallback, no server, no secrets.
6. High quality floor: responsive from 360px, keyboard accessible, AA contrast, reduced motion, semantic HTML, per-route titles and metadata.
7. Build, typecheck, unit tests and a real-browser pass are green.

## 3. Non-goals

- No real backend, database, auth, payments, analytics or third-party API calls. Demo interactions run client-side on local data.
- No real contact form submission (mailto link from config is enough).
- No blog CMS, no admin, no i18n.
- No actual deployment until the user confirms (hosting is prepared, then a separate confirmation runs the push/deploy).
- No invented brand name or logo.

## 4. Anti-goals (failure even if it technically works)

- Looks templated: cream + serif + terracotta, near-black + acid green or vermilion, rounded SaaS card kit, all-caps eyebrows on every section, fake 01/02/03 markers, mono labels and arrows on every link, decorative gradient washes, fade-and-slide on every section, stock photos.
- Demos look like color swaps of one template; each demo must be its own design world.
- Demos are static mockups with dead buttons; every listed interaction must work.
- Brand name, email or domain hardcoded in components.
- Deep links break on GitHub Pages or after attaching a custom domain.

## 5. Constraints

- User constraints: free hosting now; nameless and unbranded but easily updatable; 6-10 showcase designs; custom domain may be added later.
- Workspace rules: no em dashes in any copy, comment or doc; never commit or push without being asked; confirm before the first push; never weaken checks.
- Stack: Vite + React + TypeScript static SPA. Plain CSS with design tokens (CSS custom properties). Self-hosted fonts via @fontsource. Hand-built SVG charts (no chart library). Vitest + Testing Library for unit tests. Headless Chrome (workspace cdp-run.js or Playwright) for E2E.
- No external requests at runtime: no Google Fonts CDN, no remote images, no CDN scripts.
- Artwork is self-contained SVG/CSS illustrations.
- Mobile-first responsive from 360px; desktop content max width about 1360-1440px with truly full-bleed backgrounds.

## 6. Approaches considered

- **A. Vite + React + TypeScript static SPA (chosen).** One static bundle, shared shell and tokens, each demo scoped as its own route with its own CSS. Matches workspace tooling and free GitHub Pages hosting. SEO handled with per-route metadata, JSON-LD, sitemap and 404 fallback.
- **B. Astro static HTML with islands.** Best out-of-box static SEO, but a second framework to maintain and less shared workspace tooling.
- **C. Zero-build HTML/CSS/JS.** Simplest hosting, but heavy duplication and drift across eight demos and the main site.

User picked A. The how below was decided by the builder as part of the approved plan unless marked as a user decision.

## 7. Information architecture and routes

- `/` Home: Header, Hero, Services, Showcase, Process, About, Contact band, Footer.
- `/work/:slug` Demo pages, slugs: `atlas`, `pulse`, `north-supply`, `saffron`, `mono`, `relay`, `fieldnote`, `tempo`.
- `*` Not found page in the main site design.

Header nav anchors: Services (#services), Work (#work), Process (#process), About (#about), plus "Start a project" CTA (#contact) and theme toggle. Hash anchors only for in-page sections; routes stay clean paths.

Routing: `BrowserRouter` with `basename={import.meta.env.BASE_URL}`. `vite.config.ts` sets `base: process.env.VITE_BASE ?? '/'`. A postbuild script copies `dist/index.html` to `dist/404.html` so GitHub Pages serves deep links. On load, a tiny inline script in `index.html` applies the stored theme before paint to avoid a flash.

## 8. Site identity and config (`src/site.config.ts`)

One typed module is the single source for:

```ts
export const siteConfig = {
  brand: {
    name: "",              // empty = unbranded; header shows descriptor
    descriptor: "Full-stack developer", // used when name is empty
    markLabel: "Home",     // aria-label for the geometric mark
  },
  contact: {
    email: "hello@example.com",   // placeholder, update later
    ctaLabel: "Start a project",
    socials: [
      { label: "GitHub", url: "" },   // empty url = hidden, fill in later
      { label: "LinkedIn", url: "" },
    ],
  },
  availability: {
    status: "Available for new projects",
    location: "Remote, worldwide",
  },
  domain: "", // e.g. "https://example.com" once a custom domain exists
}
```

Rules:
- No component hardcodes a brand name, email or URL; all read from config.
- Social entries with an empty `url` are not rendered at all (no dead links). The contact band always shows the email from config as a mailto link.
- Canonical config path is `src/site.config.ts` everywhere (docs, README, tests).
- The header shows a small geometric mark (placeholder SVG) plus `brand.name || brand.descriptor`.
- README has a "Make it yours" section: rename/tagline, contact, then custom domain steps (repo name sets the Pages base; custom domain: add `CNAME` file or Pages settings and set `siteConfig.domain` for canonical URLs and sitemap).
- Favicon is a placeholder SVG mark in `public/`.

## 9. Main site visual system

Tokens in `src/styles/tokens.css` for both themes (`:root` light, `[data-theme="dark"]` dark) and all values from DESIGN_BRIEF.md: paper `#F2F4F2`, surface `#FFFFFF`, ink `#12161A`, steel `#59636D`, hairline `#D5DAD6`, accent `#F5C400`, accent text `#8A6D00`; dark: graphite `#0F1317`, panel `#171D23`, chalk `#E8EAE6`, muted `#94A0AA`, hairline `#2A333B`, accent `#F5C400`. Also spacing scale, type scale, max width, z-index scale. Verify AA contrast for all text pairings; adjust the small accent text shade if needed while staying in the same hue family. No shadows, no rounded cards: hierarchy uses hairlines, spacing and type (Card 8 Surface). Drafting grid is visible in hero and section gutters (Card 6 Grid).

Fonts: `@fontsource/archivo` (600, 700, 800), `@fontsource/ibm-plex-sans` (400, 500, 600), `@fontsource/ibm-plex-mono` (500). Imported in `main.tsx`.

Type roles: display Archivo tight; body IBM Plex Sans; annotations IBM Plex Mono uppercase small tracking only for real technical values (dimensions, coordinates, spec rows, counts).

Header: sticky, hairline bottom, mark + descriptor left, nav center/right, theme toggle (cycles light/dark, or light/dark/system; at minimum light/dark with persistence in localStorage), CTA button in Signal yellow with ink text. Mobile: accessible menu (button toggles panel, focus management, Escape closes).

Hero: full-bleed drafting grid background, huge Archivo statement (working copy: "Full-stack development, designed like engineering." with a sub-line listing design, build, dashboards, SEO, AI), primary CTA to contact, secondary to work, and a spec block of real facts about this build or the offer (e.g. static and fast by default, responsive from 360px, both themes, 8 live demos) annotated with mono and dimension ticks. No invented performance numbers, client counts, years or awards; every claim must be true. Headline breaks the grid once (e.g. bleeds past a column rule or ruler). No stock imagery.

Services: hairline matrix of six cells (Web design, Website builds, Dashboards and internal tools, SEO optimization, AI integration, Care and growth covering performance, accessibility, hosting, automation). Each cell: service name, short outcome-focused copy, 3-4 capability tags in mono. No fake numbering.

Showcase: full-bleed gallery of 8 plates. Each plate: demo name, one-line description, service tag, "Open live demo" link to `/work/<slug>`. Include a live preview: a lazy-loaded scaled iframe of the demo route (pointer-events none, aria-hidden, fixed aspect ratio), or a hand-built SVG/CSS thumbnail if iframes are unreliable; must not jank the page. Gallery links work without JS-driven hover.

Process: four-step timeline (Discover, Design, Build, Launch and grow) drawn as a dimension line with ticks. Steps are a true sequence, so markers are allowed here.

About: spec sheet layout: short positioning paragraph, capability list (front-end, back-end, APIs, databases, performance, accessibility, analytics), working principles. No fake testimonials, no fake logos, no invented years or metrics.

Contact: full-bleed Signal yellow or ink band with large statement and mailto button from config; show email from config. Footer: sitemap links, socials from config, "Built with care. Placeholder details in site.config.ts" or neutral small print.

## 10. The measured page (memorable element)

- Ruler ticks along a thin top/left strip (desktop) using CSS repeating gradients or SVG; subtle hairline tone.
- A mono pointer coordinate readout (e.g. `X 0842 Y 0310`) fixed in a corner, updated on pointermove via a ref/CSS variables (no React re-render per move).
- Dimension callouts on the hero block and section headers (e.g. width/columns/height in px or grid columns) computed via ResizeObserver, redrawing on resize.
- Hidden on small screens where clutter outweighs benefit; disabled or static when `prefers-reduced-motion: reduce`.
- Must not intercept pointer events or cover text.

## 11. Showcase demos (each its own world)

Shared requirements for every demo:
- Route `/work/<slug>`, rendered inside a demo shell that adds a slim neutral showcase bar (fixed bottom or top, graphite background, mono text): "Showcase demo" + name + link "All demos" (`/`#work anchor or `/`) + previous/next demo. Bar is visually distinct from the demo and does not hide content (reserve space).
- Root element carries its own scoped class (e.g. `.demo-atlas`) and CSS file; its tokens never leak into the main site and vice versa. Its own fonts via @fontsource, self-hosted.
- Responsive from 360px; keyboard accessible; focus visible; semantic headings; images are inline SVG/CSS with labels; reduced motion respected.
- All copy written out (no lorem ipsum), no em dashes.
- Per-route `document.title` and meta description.
- Demos may have their own theme (dark or light) independent of the main site theme; they do not need to support both unless specified.
- Every interaction listed below works client-side. No external calls.
- Demos link back through the showcase bar only; their own nav/buttons do not navigate to nonexistent pages (use in-page anchors, real states, or clearly labeled demo actions).

Demo specs:

1. **Atlas** (`atlas`): SaaS landing page for a fictional product analytics tool ("Atlas").
   - World: bright, crisp product marketing. Cool white background `#F7F8FB`, ink `#0E1424`, primary indigo `#3B4FE0`, soft mint accent. Sora (display) + Inter (body). Generous spacing, product UI mock built in HTML/SVG.
   - Sections: nav, hero with product mock, logo strip (fictional initials, not real brands), feature grid (3-4), metrics band, pricing with monthly/annual toggle that updates prices and savings, testimonials, FAQ accordion, CTA, footer.
   - Interactions: billing toggle, FAQ accordion, mobile nav.

2. **Pulse** (`pulse`): Operations dashboard for a fictional logistics/marketplace ops team.
   - World: dense dark app UI. Background `#0B1220`, panels `#111A2C`, text `#E6EDF7`, cyan `#22D3EE` primary, amber `#FBBF24` secondary. Inter + JetBrains Mono for figures. Left sidebar, top bar with date-range chips (7d/30d/90d), 4 KPI stat cards with sparklines, revenue area/line chart, category bar chart, recent orders table, insight panel.
   - Data: deterministic local dataset (seeded generator or static arrays), no network.
   - Interactions: date-range chips recompute KPIs, charts and table; chart hover tooltip; table search, status filter tabs, sortable columns, row count; sidebar collapse on mobile.

3. **North Supply** (`north-supply`): Outdoor gear storefront for a fictional brand.
   - World: warm field-catalog. Bone `#F5EFE4`, forest `#234D3C`, rust `#C4552D`, ink `#1E1B16`. Fraunces (display) + Karla (body). SVG gear illustrations (tent, pack, lantern, boots, etc.).
   - Sections: announcement bar, header with cart button/count, hero, category filters, product grid (10-12 products with price, category, rating), product quick-view modal (size/color choice, add to cart), cart drawer (line items, quantity steppers, remove, subtotal, mock checkout button). Clicking checkout shows an inline notice inside the drawer ("Demo storefront. Checkout is not connected.") and leaves the cart intact; the notice is the asserted outcome in tests. Cart drawer also closes via Escape and returns focus to the cart button.
   - Interactions: category filter, sort by price/name, quick view modal (Escape closes, focus returns), add to cart, adjust quantities, totals and cart count update.

4. **Saffron** (`saffron`): Restaurant site for a fictional wood-fired bistro.
   - World: moody editorial dining. Charcoal `#191614`, warm text `#F3EDE4`, saffron `#E0A128`, deep olive `#3A3F2A`. Cormorant Garamond (display) + Work Sans (body).
   - Sections: hero, story, menu with tabs (Small plates, Wood-fired, Desserts) and prices, hours and location block, reservation form (date, time, party size, name) that shows a clear demo confirmation summary, gallery strip of dish cards/SVG art, footer.
   - Interactions: menu tabs, reservation validation and confirmation state, mobile nav.

5. **Mono** (`mono`): Portfolio for a fictional designer/art director.
   - World: stark black and white editorial. Paper `#FAFAF7`, ink `#111111`, one cobalt accent `#1F3BFF`. Space Grotesk (display) + Newsreader (body).
   - Sections: statement, selected work list with hover/focus preview pane, three case study blocks (problem, role, outcome with fictional results clearly presented as demo content), about with capabilities, contact.
   - Interactions: work list hover/keyboard focus updates preview; category filter for projects; smooth anchor navigation respecting reduced motion.

6. **Relay** (`relay`): AI support assistant landing page with a working simulated chat.
   - World: clean futuristic light. Background `#F4F3FF`, ink `#15132B`, electric violet `#5B3DF5`, mint `#5EEAD4` highlights. Sora (display) + Inter (body) + JetBrains Mono (labels).
   - Sections: hero with pitch and live chat widget, capability cards, how-it-works, personas selector, integration list (text chips), pricing tiers, trust note ("Demo answers are generated locally in your browser").
   - Chat: suggested prompt chips, input, send button; local intent matching over a small canned knowledge base produces helpful answers (pricing, setup, integrations, handoff to human) with a streaming-style typewriter effect, typing indicator, message history, reset button. Clearly labeled as a local demo. Reduced motion: no typewriter, instant answers.

7. **Fieldnote** (`fieldnote`): SEO content site for a fictional home-energy advice publication.
   - World: reading-first editorial. Warm white `#FFFDF8`, forest ink `#1E2A23`, clay `#B4532A`, soft sage `#DDE5DA`. Source Serif 4 (display/body headings) + Public Sans (UI/body). Must look polished and distinct from the restaurant demo (brighter, calmer, magazine-like).
   - Sections: hub with featured guide and article cards (search/filter by topic), and a full guide article view (switchable in-page or nested route state) with long-form structured content (H1/H2/H3 hierarchy, callouts, comparison table, FAQ accordion, sources list).
   - SEO showcase: reading progress bar, sticky table of contents with scrollspy, and an "SEO under the hood" panel showing live meta title/description, canonical, Open Graph preview and JSON-LD snippet for the article (clearly a demo panel, actual JSON-LD also emitted in the page).
   - Interactions: topic filter/search, TOC scrollspy, FAQ accordion, progress bar, SEO panel toggle.

8. **Tempo** (`tempo`): Fitness studio class schedule and booking flow for a fictional studio.
   - World: energetic athletic. Off-white `#F7F5F2`, ink `#111214`, cobalt `#1F4BFF` primary, yellow `#FFD23F` highlight, with bold ink bands. Anton (display, condensed uppercase headlines) + DM Sans (body).
   - Sections: hero with next class callout, weekly timetable (Mon-Sun) of class types (Strength, HIIT, Yoga, Cycle), filters by class type and instructor, instructor cards, class detail panel, passes/pricing, footer.
   - Booking: clicking a class opens a detail panel with spots left; "Reserve spot" adds to My bookings list, decrements spots, shows confirmation; "Cancel" frees the spot. State in memory (and optionally localStorage). Filters update the timetable.

## 12. Showcase data

`src/demos/registry.ts` (or `site.config` adjacent module) exports the ordered list of demos with slug, name, tagline, service, route path, component (lazy loaded), and optional preview flag. Gallery, navigation, demo shell prev/next, document titles and sitemap generation all read from it.

## 13. SEO and metadata baseline

- `index.html`: lang en, title, meta description, viewport, theme-color (both schemes), OG/Twitter defaults, placeholder favicon, inline no-flash theme script.
- Per-route title and description updated on navigation (small `useDocumentMeta` hook) for home, 404 and 8 demos.
- JSON-LD: ProfessionalService with config values on home; Article/Breadcrumb/FAQ on Fieldnote demo; no fake ratings.
- `public/robots.txt` allowing all; sitemap generated at build from `siteConfig.domain` when set (or a relative placeholder with README note) and demo routes.
- Semantic landmarks (`header`, `nav`, `main`, `section` with accessible names, `footer`), one H1 per page/view, logical heading order, skip link, alt/aria labels on SVG illustrations.

## 14. Project layout (target)

```
studio-site/
  DESIGN_BRIEF.md
  README.md
  docs/superpowers/specs/2026-12-23-services-site-design.md
  docs/superpowers/plans/2026-12-23-services-site.md
  index.html
  package.json, package-lock.json
  vite.config.ts, tsconfig.json, tsconfig.node.json
  .gitignore
  scripts/postbuild.mjs        (copies dist/index.html to dist/404.html, sitemap)
  public/ favicon.svg, robots.txt, og-image (SVG/PNG placeholder)
  src/
    main.tsx, App.tsx
    site.config.ts
    demo-registry.ts
    styles/tokens.css, base.css, site.css
    components/ (Header, Footer, ThemeToggle, DraftingOverlay, Hero, ServiceMatrix,
                 ShowcaseGallery, ProcessTimeline, AboutSpec, ContactBand, DemoShell, ...)
    pages/ Home.tsx, NotFound.tsx
    demos/<slug>/  (one folder each: Component.tsx, demo.css, data.ts, tests)
    hooks/ (useDocumentMeta, useTheme, ...)
    test/ setup.ts
  .github/workflows/deploy.yml
```

## 15. Testing and verification

- Unit/component tests (Vitest + Testing Library): theme toggle persistence, config-driven header/contact, showcase registry count and links, and at least the core interactions per demo: Atlas billing toggle and FAQ, Pulse range/filter/sort recompute, North Supply cart totals, Saffron menu tabs and reservation confirmation, Mono filter and preview, Relay reply and reset, Fieldnote filter/TOC/FAQ, Tempo filter and booking/cancel.
- Typecheck (`tsc --noEmit`), lint if configured, production build (`npm run build`) and local preview (`vite preview`).
- Real browser E2E (headless Chrome via workspace `cdp-run.js` or Playwright) on the built preview: home loads with no console errors; both themes; all 8 demo routes reachable from the gallery; key interaction per demo; mobile width 360px; keyboard focus visible; reduced-motion sanity.
- Contrast check of token pairs.
- Review of the full diff before the first commit/push.
- A build check and review pass per workspace rules.

## 16. Deploy path (after user confirmation)

- New GitHub repo for `studio-site`, GitHub Actions workflow builds and publishes `dist/` to GitHub Pages; the workflow derives `VITE_BASE` at run time from the repository name (`/<repo>/`), so no repo name or account is hardcoded; `404.html` fallback. Sitemap and canonical URLs use `siteConfig.domain` when set and are skipped or documented as placeholders when empty.
- `.nojekyll` in the published output.
- First push and Pages enablement, repo visibility and live verification only after the user confirms.
- README documents switching to a custom domain later (Pages custom domain + `CNAME` + set `siteConfig.domain`, rebuild).

## 17. Definition of done

- Home and 8 demos complete and polished in a real browser at 360px, 768px, 1280px, 1440px in light and dark (main site), with all listed interactions working.
- Config is the only place brand, contact and domain values live; README explains rebranding and domain.
- All checks green (`npm test`, typecheck, build) and E2E pass reported; reviewer findings resolved.
- No em dashes anywhere; no secrets; no external runtime requests.

## 18. Left to the builder

Exact copy, exact SVG/CSS artwork, minor palette/font supporting shades within each demo's stated direction, component decomposition, data shapes, test details, and any accessibility refinements, as long as the constraints, design directions and interaction lists above hold.
