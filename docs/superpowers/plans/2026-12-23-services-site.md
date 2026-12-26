# Full-Stack Services Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the unbranded, config-driven full-stack services site with a full-bleed technical/industrial home page and eight distinct, interactive showcase demos, ready for free GitHub Pages hosting.

**Architecture:** Vite + React + TypeScript static SPA. One design system for the main site in plain CSS tokens; each demo is a lazy-loaded route under `/work/<slug>` with its own scoped CSS and visual world. A single `src/site.config.ts` holds identity and contact data; `src/demo-registry.ts` holds the ordered demo list and lazy components. No backend, no external runtime requests.

**Tech Stack:** React 19, React Router 7 (`BrowserRouter`), Vite 8, TypeScript 5.9, plain CSS custom properties, @fontsource self-hosted fonts, Vitest + Testing Library (jsdom), hand-built SVG charts, headless Chrome E2E via the workspace `cdp-run.js`.

**Spec:** `docs/superpowers/specs/2026-12-23-services-site-design.md` (with `DESIGN_BRIEF.md` beside it)

## Global Constraints

- No em dashes anywhere (copy, code, comments, docs, test names). Use commas, colons, semicolons or parentheses.
- No external runtime requests: fonts only via @fontsource imports, artwork only inline SVG/CSS, no stock photos, no CDN scripts, no analytics.
- No invented brand name, client names, real logos, metrics or awards. Every claim must be true. Demo content is clearly fictional demo content.
- Brand name, descriptor, email, socials, availability, domain come only from `src/site.config.ts` (canonical path; no other config path). Social entries with an empty `url` are not rendered.
- Main site tokens: light (paper) bg `#F2F4F2`, surface `#FFFFFF`, text `#12161A`, muted `#59636D`, line `#D5DAD6`, accent `#F5C400`, text-on-accent `#12161A`, accent text `#8A6D00` (darken to `#6F5A00` if contrast fails AA); dark (graphite) bg `#0F1317`, surface `#171D23`, text `#E8EAE6`, muted `#94A0AA`, line `#2A333B`, accent `#F5C400`, text-on-accent `#0F1317`.
- Main site follows Card 8 Surface: no rounded cards with shadows, hierarchy from hairlines, spacing and type. No decorative gradients on the main site.
- Every demo's CSS is scoped under its `demo-<slug>` root class. Demo CSS never styles `html`, `body`, `:root` or generic elements outside its root. Main site CSS never targets demo internals.
- Responsive from 360px. Visible keyboard focus. AA contrast. `prefers-reduced-motion: reduce` disables or simplifies every non-essential animation (overlay, typewriter, smooth scroll).
- Routes: `/` home; `/work/<slug>` with slugs `atlas`, `pulse`, `north-supply`, `saffron`, `mono`, `relay`, `fieldnote`, `tempo`; `*` not found. Router basename is `import.meta.env.BASE_URL` without the trailing slash. Vite `base` is `process.env.VITE_BASE ?? '/'`.
- Do not commit or push; leave all work in the working tree. Never weaken a check to get green.
- Every task ends with its tests passing and `npm run typecheck` clean. Do not install chart, UI, CSS-in-JS or animation libraries; use the dependency list from Task 1 only.
- Do not modify files owned by another task beyond your task's Interfaces list. Shared files (`src/App.tsx`, `src/pages/Home.tsx`, `src/styles/site.css`, `package.json`) are only edited by the task that lists them.

## Review Focus

The spec implies these failure modes; the named task owns the pinning test:

1. **Deep links and base path:** a cold load of `/work/pulse` (locally and on Pages under `/<repo>/`) renders the Pulse demo via the 404 fallback, never a blank page or the wrong route (Tasks 4, 5, 14).
2. **Theme persistence edge:** stored `light`/`dark` applies before paint and survives reload; an absent or invalid stored value falls back to `prefers-color-scheme`, never to a broken attribute (Task 2).
3. **Empty config placeholders:** empty `brand.name` shows the descriptor; empty social URLs render nothing; no `#` dead links (Task 2).
4. **Empty and terminal interaction states:** cart quantity to zero removes the line and updates totals; cancelling the last booking restores the spot and shows the empty state; searches with zero matches show readable empty states; unknown demo slug renders the 404 page (Tasks 4, 7, 8, 12, 13).
5. **Scoping and navigation safety:** demo styles stay under their root class and do not leak; every internal link resolves; Escape closes menus, modals, drawers and dialogs and returns focus; the showcase bar never covers the last content block (Tasks 2, 4, 8, 13, 14).

---

### Task 1: Scaffold, tooling, tokens, config

**Files:**
- Create: `package.json`, `package-lock.json` (via npm), `vite.config.ts`, `tsconfig.json`, `tsconfig.node.json`, `index.html`, `.gitignore`, `src/main.tsx`, `src/App.tsx`, `src/styles/tokens.css`, `src/styles/base.css`, `src/site.config.ts`, `src/test/setup.ts`, `src/site.config.test.ts`, `src/styles/tokens.test.ts`

**Interfaces (Produces):**
- `src/site.config.ts`:
  ```ts
  export type SocialLink = { label: string; url: string }
  export type SiteConfig = {
    brand: { name: string; descriptor: string; markLabel: string }
    contact: { email: string; ctaLabel: string; socials: SocialLink[] }
    availability: { status: string; location: string }
    domain: string
  }
  export const siteConfig: SiteConfig
  ```
  Values: `brand: { name: "", descriptor: "Full-stack developer", markLabel: "Home" }`, `contact: { email: "hello@example.com", ctaLabel: "Start a project", socials: [{ label: "GitHub", url: "" }, { label: "LinkedIn", url: "" }] }`, `availability: { status: "Available for new projects", location: "Remote, worldwide" }`, `domain: ""`.
- `src/styles/tokens.css`: CSS variables on `:root` and `[data-theme="dark"]`: `--color-bg`, `--color-surface`, `--color-text`, `--color-muted`, `--color-line`, `--color-accent`, `--color-on-accent`, `--color-accent-text`, `--font-display`, `--font-body`, `--font-mono`, `--max-width: 1360px`, `--space-1..8`, `--header-h`, `--focus-ring`.
- `src/styles/base.css`: reset, body font/colors from tokens, `:focus-visible` outline, `.visually-hidden`, skip-link style, `@media (prefers-reduced-motion: reduce)` global rule, `html { color-scheme: light dark }` scoped per theme.

**Steps:**
- [ ] Scaffold manually in `~/Documents/Default Project/studio-site`: `npm init -y`, then install `react@^19.2.4 react-dom@^19.2.4 react-router-dom@^7.18.4` and font packages `@fontsource/archivo @fontsource/ibm-plex-sans @fontsource/ibm-plex-mono @fontsource/sora @fontsource/inter @fontsource/jetbrains-mono @fontsource/fraunces @fontsource/karla @fontsource/cormorant-garamond @fontsource/work-sans @fontsource/space-grotesk @fontsource/newsreader @fontsource/source-serif-4 @fontsource/public-sans @fontsource/anton @fontsource/dm-sans`; dev deps `vite@^8.3.8 @vitejs/plugin-react@^6.3.0 typescript@^5.9.3 @types/react@^19.2.0 @types/react-dom@^19.2.0 vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event`.
- [ ] Set scripts: `dev: "vite"`, `build: "tsc --noEmit && vite build"`, `preview: "vite preview"`, `test: "vitest run"`, `test:watch: "vitest"`, `typecheck: "tsc --noEmit"`. `"type": "module"`, `"private": true`.
- [ ] `vite.config.ts` with react plugin, `base: process.env.VITE_BASE ?? '/'`, test config `{ environment: 'jsdom', setupFiles: './src/test/setup.ts', globals: true }`.
- [ ] `src/test/setup.ts`: import `@testing-library/jest-dom/vitest`; polyfill `window.matchMedia` and `ResizeObserver` if missing; `afterEach(cleanup)`.
- [ ] `.gitignore`: `node_modules`, `dist`, `.env*`, `*.local`.
- [ ] Write `src/site.config.ts`, `src/styles/tokens.css`, `src/styles/base.css`, minimal `src/App.tsx`, `src/main.tsx` (imports Archivo 600/700/800, IBM Plex Sans 400/500/600, IBM Plex Mono 500, tokens, base; renders `<BrowserRouter basename={...}><App /></BrowserRouter>`), and `index.html` (lang en, title, meta description, viewport, theme-color for light and dark, inline pre-paint theme script reading `localStorage.getItem('studio-theme')` and falling back to `matchMedia('(prefers-color-scheme: dark)')`, `<div id="root">`, module script `/src/main.tsx`).
- [ ] Write failing tests first, then implement:
  ```ts
  // src/site.config.test.ts
  expect(siteConfig.brand.name).toBe('')
  expect(siteConfig.contact.email).toBe('hello@example.com')
  expect(siteConfig.contact.socials.every((s) => s.url === '')).toBe(true)
  expect(siteConfig.domain).toBe('')
  ```
  ```ts
  // src/styles/tokens.test.ts (reads tokens.css with node:fs)
  expect(css).toContain('[data-theme="dark"]')
  for (const hex of ['#F2F4F2', '#12161A', '#F5C400', '#0F1317', '#E8EAE6']) expect(css).toContain(hex)
  ```
- [ ] Run `npm test`, `npm run typecheck`, `npm run build` and confirm all pass.

### Task 2: Theme, header, footer, shell, 404

**Files:**
- Create: `src/hooks/useTheme.ts`, `src/hooks/useDocumentMeta.ts`, `src/components/ThemeToggle.tsx`, `src/components/Header.tsx`, `src/components/Footer.tsx`, `src/pages/Home.tsx`, `src/pages/NotFound.tsx`, `src/styles/site.css`, `src/test/renderApp.tsx`, tests beside each unit.

**Interfaces (Produces):**
- `src/hooks/useTheme.ts`: `export type Theme = 'light' | 'dark'`; `export const THEME_STORAGE_KEY = 'studio-theme'`; `getInitialTheme(): Theme` (stored value wins if `'light'` or `'dark'`; otherwise matchMedia); `applyTheme(theme: Theme): void` (sets `document.documentElement.dataset.theme`); `useTheme(): { theme: Theme; toggleTheme: () => void }` (persists to localStorage).
- `src/hooks/useDocumentMeta.ts`: `useDocumentMeta(title: string, description?: string): void` (sets `document.title`, and `meta[name="description"]` content when provided).
- `src/components/Header.tsx`, `Footer.tsx`, `ThemeToggle.tsx`: default exports, no props. Header: skip link to `#main`, brand link (`href` base-aware home) with inline geometric mark SVG (aria-hidden) and text `siteConfig.brand.name || siteConfig.brand.descriptor`, nav anchors `#services`, `#work`, `#process`, `#about`, CTA `#contact` with `contact.ctaLabel`, ThemeToggle, mobile menu button with `aria-expanded` and Escape close. Footer: anchor nav, socials filtered by `url !== ''` (external links get `target="_blank" rel="noopener noreferrer"`), email mailto, small print.
- `src/test/renderApp.tsx`: `renderAt(path: string)` wraps `App` in `MemoryRouter initialEntries={[path]}` and returns Testing Library result.
- `src/pages/Home.tsx`: renders Header, `<main id="main">` with placeholder sections for ids `services`, `work`, `process`, `about`, `contact` (filled in Tasks 3 and 4), Footer.

**Steps:**
- [ ] Write failing tests: toggle flips `document.documentElement.dataset.theme`, persists to `localStorage['studio-theme']`; `getInitialTheme` returns stored value, ignores invalid `'blue'` and falls back to matchMedia; Header shows `Full-stack developer` and CTA `Start a project`; menu button toggles panel and Escape closes it; Footer renders zero external social links when urls are empty and a mailto `hello@example.com` link; `renderAt('/nope')` shows heading `Page not found` and a link home.
- [ ] Implement theme hook, meta hook, components, Home skeleton, NotFound, site.css (header sticky hairline, footer, buttons, links, section spacing). Use tokens only.
- [ ] Run `npm test` and `npm run typecheck`.

### Task 3: Home sections and the measured page

**Files:**
- Create: `src/components/Hero.tsx`, `DraftingOverlay.tsx`, `ServiceMatrix.tsx`, `ProcessTimeline.tsx`, `AboutSpec.tsx`, `ContactBand.tsx`, tests beside components.
- Modify: `src/pages/Home.tsx`, `src/styles/site.css`.

**Interfaces (Produces):** named or default exports with no props. `Home` composes, in order: `Header`, `main` (`Hero`, `ServiceMatrix`, showcase slot `id="work"` filled by Task 4, `ProcessTimeline`, `AboutSpec`, `ContactBand`), `Footer`, and mounts `DraftingOverlay` once.

**Copy pinned:**
- Hero H1: `Full-stack development, designed like engineering.` Sub-line names design, build, dashboards, SEO and AI integration. Primary CTA `Start a project` to `#contact`, secondary `See the work` to `#work`. Spec block uses only true facts about this build or offer, e.g. `Static and fast by default`, `Responsive from 360px`, `Light and dark themes`, `8 live demos`.
- ServiceMatrix: `id="services"`, exact titles: `Web design`, `Website builds`, `Dashboards and internal tools`, `SEO optimization`, `AI integration`, `Care and growth`. Each cell has outcome-focused copy and 3-4 mono capability tags. Hairline matrix, no rounded shadow cards.
- ProcessTimeline: `id="process"`, four steps: `Discover`, `Design`, `Build`, `Launch and grow`, drawn on a dimension-marked timeline.
- AboutSpec: `id="about"`, spec-sheet layout, capabilities list, principles, no invented metrics.
- ContactBand: `id="contact"`, statement, mailto button built from `siteConfig.contact.email`.
- DraftingOverlay: `aria-hidden="true"`, `pointer-events: none`; ruler strip and mono X/Y coordinate readout updated via ref/CSS variables or `requestAnimationFrame` with no state re-render per pointermove; static or hidden under `prefers-reduced-motion` and small screens; calls `useDocumentMeta` from Home with title and description.

**Steps:**
- [ ] Write failing tests: Home renders exactly one `h1` with the pinned text; six service titles present; four process step titles present; contact mailto equals `mailto:hello@example.com`; overlay exists with `aria-hidden="true"` and does not crash when `matchMedia` reports reduced motion.
- [ ] Implement components and CSS (full-bleed rules with ruler ticks, drafting grid hero, tight Archivo display, mono annotations only for real values, theme tokens for both themes).
- [ ] Check contrast of `--color-accent-text` on `--color-bg` in both themes is at least 4.5:1 and adjust the shade if not.

### Task 4: Showcase registry, gallery, demo shell, routes

**Files:**
- Create: `src/demo-registry.ts`, `src/demo-registry.test.ts`, `src/components/ShowcaseGallery.tsx`, `src/components/DemoShell.tsx`, `src/components/DemoRoute.tsx`, tests, `src/demos/atlas/AtlasPage.tsx`, `src/demos/pulse/PulsePage.tsx`, `src/demos/north-supply/NorthSupplyPage.tsx`, `src/demos/saffron/SaffronPage.tsx`, `src/demos/mono/MonoPage.tsx`, `src/demos/relay/RelayPage.tsx`, `src/demos/fieldnote/FieldnotePage.tsx`, `src/demos/tempo/TempoPage.tsx` (placeholders replaced in Tasks 6-13).
- Modify: `src/App.tsx`, `src/pages/Home.tsx`, `src/styles/site.css`.

**Interfaces (Produces):**
```ts
// src/demo-registry.ts
export type DemoMeta = { slug: string; name: string; tagline: string; service: string }
export const demos: DemoMeta[] // ordered, exact entries below
export function getDemo(slug: string): DemoMeta | undefined
export function getAdjacentDemos(slug: string): { prev: DemoMeta | null; next: DemoMeta | null }
export const demoComponents: Record<string, LazyExoticComponent<ComponentType>> // keyed by slug, React.lazy
```
Ordered entries: `atlas` / `Atlas` / `Analytics SaaS landing page` / `Web design and build`; `pulse` / `Pulse` / `Operations dashboard with live-feeling data` / `Dashboards and internal tools`; `north-supply` / `North Supply` / `Outdoor gear storefront with a working cart` / `Websites and e-commerce`; `saffron` / `Saffron` / `Wood-fired bistro site with bookings` / `Web design and build`; `mono` / `Mono` / `Editorial portfolio for a design studio` / `Portfolio and brand sites`; `relay` / `Relay` / `AI support assistant with a live chat demo` / `AI integration`; `fieldnote` / `Fieldnote` / `SEO-first guide site with metadata panel` / `SEO optimization`; `tempo` / `Tempo` / `Fitness studio timetable and booking` / `Web apps and booking`.

- Routes in `App.tsx`: `/` Home, `/work/:slug` `DemoRoute`, `*` NotFound.
- `DemoRoute`: unknown slug renders `NotFound`; reads `preview=1` search param; in preview renders only the lazy component in `Suspense`; otherwise wraps it in `DemoShell`. Lazy component file names: `AtlasPage`, `PulsePage`, `NorthSupplyPage`, `SaffronPage`, `MonoPage`, `RelayPage`, `FieldnotePage`, `TempoPage` (default exports).
- `DemoShell({ demo, children })`: renders children, then a fixed bottom nav `aria-label="Showcase demo navigation"` with `Showcase demo`, demo name, `All demos` anchor to `${import.meta.env.BASE_URL}#work`, and previous/next `Link`s (`Previous: <name>`, `Next: <name>`) when adjacent demos exist; reserves bottom padding so the bar never covers content.
- `ShowcaseGallery`: `section id="work"` with heading, intro, grid of 8 `<article>` plates. Each plate: `<h3>` with `Link` to `/work/<slug>` showing name, service in mono, tagline, and a lazy live preview `<iframe src={`${base}work/${slug}?preview=1`} loading="lazy" tabIndex={-1} aria-hidden="true">` inside a `16/10` clipped wrapper, scaled with container query units or equivalent so it does not jank. Placeholder pages in this task: `<div className="demo demo-<slug>"><h1>Name</h1></div>`.

**Steps:**
- [ ] Write failing tests: registry has 8 entries in the pinned order with unique slugs, all fields non-empty; `getAdjacentDemos('atlas')` gives `prev: null, next.name: 'Pulse'`; `getAdjacentDemos('tempo')` gives `next: null`; `demoComponents` keys equal slugs. Gallery renders 8 links to `/work/<slug>` and 8 iframes with `?preview=1` and `loading="lazy"`. `renderAt('/work/pulse')` shows Pulse content plus bar with `All demos` link ending `#work`, next link to `/work/north-supply`, prev to `/work/atlas`; `renderAt('/work/atlas?preview=1')` shows demo content and no showcase bar; `renderAt('/work/unknown')` shows `Page not found`.
- [ ] Implement registry, gallery, shell, routes, placeholders, CSS.
- [ ] Run `npm test` and `npm run typecheck`.

### Task 5: SEO baseline, postbuild, Pages workflow, README

**Files:**
- Create: `scripts/postbuild.mjs`, `src/components/StructuredData.tsx`, `public/favicon.svg`, `public/robots.txt`, `.github/workflows/deploy.yml`, `README.md`, `scripts/postbuild.test.ts` (or `src/test/postbuild.test.ts`).
- Modify: `package.json` (`build` becomes `tsc --noEmit && vite build && node scripts/postbuild.mjs`), `index.html`, `src/pages/Home.tsx`.

**Interfaces (Produces):**
- `scripts/postbuild.mjs` exports `buildSitemap(domain: string, slugs: string[]): string` and when run directly: copies `dist/index.html` to `dist/404.html`, writes empty `dist/.nojekyll`, reads `domain` from `src/site.config.ts` and slugs from `src/demo-registry.ts` by regex, writes `dist/sitemap.xml` only when `domain` is non-empty.
- `StructuredData` renders `<script type="application/ld+json">` with `@type: ProfessionalService`, name `siteConfig.brand.name || siteConfig.brand.descriptor`, email, areaServed from availability; no address, no ratings, no invented values.
- `index.html` head: description, `og:title`, `og:description`, `og:type`, `twitter:card`, theme colors. Use `/favicon.svg` (Vite rewrites public paths with `base`).
- `deploy.yml`: on push to `main` and `workflow_dispatch`; permissions `contents: read`, `pages: write`, `id-token: write`; concurrency `pages`; build job Node 22, `npm ci`, `npm run build` with `VITE_BASE: /${{ github.event.repository.name }}/`, upload `dist` via `actions/upload-pages-artifact@v3`; deploy job `actions/deploy-pages@v4` with `github-pages` environment.

**Steps:**
- [ ] Write a failing test for `buildSitemap`: returns empty string when domain is `''`; with `https://example.com` and slugs returns `<loc>https://example.com/</loc>` and one `<loc>` per `/work/<slug>` URL.
- [ ] Implement postbuild, StructuredData, favicon (geometric mark SVG placeholder), robots, workflow, README. README covers: what it is, commands, structure, "Make it yours" (edit `src/site.config.ts`: brand name/descriptor, email, socials; empty social url hides it), "Use your own domain later" (set Pages custom domain, add `CNAME` if using an external domain, set `siteConfig.domain`, rebuild so sitemap and canonical URLs update), "Deploy" (push to `main` runs the workflow; first time set repo Settings > Pages > Source to GitHub Actions).
- [ ] Run `npm test`, `npm run build`, then verify `dist/index.html`, `dist/404.html`, `dist/.nojekyll` exist and `dist/index.html` references assets under `/` (base applies when `VITE_BASE` is set; run once with `VITE_BASE=/studio-site/ npm run build` and confirm asset URLs start with `/studio-site/`).

### Task 6: Atlas demo (SaaS landing)

**Files:**
- Replace: `src/demos/atlas/AtlasPage.tsx`; Create: `src/demos/atlas/demo.css`, `src/demos/atlas/data.ts`, `src/demos/atlas/AtlasPage.test.tsx`.

**Interfaces:** default export component, root `<div className="demo demo-atlas">`, imports `./demo.css` and fonts `@fontsource/sora/600.css`, `@fontsource/sora/700.css`, `@fontsource/inter/400.css`, `@fontsource/inter/500.css`, `@fontsource/inter/600.css`; calls `useDocumentMeta('Atlas · Showcase demo', ...)`.

**Build (spec 11.1):** World: cool white `#F7F8FB`, ink `#0E1424`, indigo `#3B4FE0`, soft mint accent. Sections: in-page nav, hero with HTML/SVG product UI mock, fictional logo strip (invented marks, not real brands), feature grid, metrics band, pricing (3 tiers, `data.ts` `plans` with monthly/annual prices), testimonials (fictional), FAQ accordion, CTA, footer. Billing toggle: monthly shows `$19`, `$49`, `$99`; annual shows `$15`, `$39`, `$79` with a "billed yearly" note.

**Tests:** billing toggle changes the three displayed prices and toggles the note; FAQ button reveals its answer and flips `aria-expanded`; mobile nav opens and Escape closes it; `useDocumentMeta` title set.

### Task 7: Pulse demo (operations dashboard)

**Files:**
- Replace: `src/demos/pulse/PulsePage.tsx`; Create: `src/demos/pulse/demo.css`, `src/demos/pulse/data.ts`, `src/demos/pulse/PulsePage.test.tsx`.

**Interfaces:** default export, root `.demo.demo-pulse`; imports fonts `@fontsource/inter/400.css`, `500.css`, `600.css`, `@fontsource/jetbrains-mono/400.css`, `600.css`; `useDocumentMeta('Pulse · Showcase demo', ...)`.

**Build (spec 11.2):** World: `#0B1220` bg, `#111A2C` panels, `#E6EDF7` text, cyan `#22D3EE`, amber `#FBBF24`. Deterministic local dataset in `data.ts`: 90 daily points (date, revenue, orders, sessions, onTimeRate), categories, 24 orders (`id`, `customer`, `city`, `status` in `Delivered | In transit | Delayed | Processing`, `amount`, `date`). Layout: sidebar (collapses under a toggle button at narrow widths), top bar with range chips `7d | 30d | 90d`, 4 KPI cards (Revenue, Orders, Avg. order value, On-time rate) with sparklines, revenue area/line SVG chart with hover tooltip, category bar chart, orders table, insight panel.

**Interactions and tests:** 7d vs 90d produce different pinned KPI values from the fixture; range chip `aria-pressed` state; chart point hover shows tooltip with its value; status tab + search filter rows and update `Showing X of Y orders`; gibberish search shows empty-state row `No orders match these filters.`; sorting by Amount sets `aria-sort` and orders rows descending; sidebar toggle flips `aria-expanded`.

### Task 8: North Supply demo (outdoor storefront)

**Files:**
- Replace: `src/demos/north-supply/NorthSupplyPage.tsx`; Create: `src/demos/north-supply/demo.css`, `src/demos/north-supply/data.ts`, `src/demos/north-supply/art.tsx` (inline SVG product illustrations), `src/demos/north-supply/NorthSupplyPage.test.tsx`.

**Interfaces:** default export, root `.demo.demo-north-supply`; fonts `@fontsource/fraunces/600.css`, `700.css`, `@fontsource/karla/400.css`, `500.css`, `700.css`; `useDocumentMeta('North Supply · Showcase demo', ...)`.

**Build (spec 11.3):** World: bone `#F5EFE4`, forest `#234D3C`, rust `#C4552D`, ink `#1E1B16`. 12 products in `data.ts` (id, name, category `Packs | Shelter | Cooking | Apparel | Lighting`, price, rating, options) with SVG art. Sections: announcement bar, header with cart button showing count, hero, category filter chips, sort select (`Featured`, `Price: low to high`, `Price: high to low`, `Name A-Z`), product grid, quick-view dialog (`role="dialog"`, `aria-modal="true"`, option choice, `Add to cart`, Escape closes and returns focus to trigger), cart drawer dialog (line items, quantity steppers, remove, subtotal, `Checkout` button that shows inline notice `Demo storefront. Checkout is not connected.` and keeps the cart, Escape closes and returns focus to cart button).

**Tests:** quick view add increments cart count and adds a line with correct subtotal; stepper plus/minus updates totals; decrement to zero removes the line; checkout shows the demo notice and items remain; Escape closes drawer and focus returns to cart button; category filter and price sort change the listed products.

### Task 9: Saffron demo (restaurant)

**Files:**
- Replace: `src/demos/saffron/SaffronPage.tsx`; Create: `src/demos/saffron/demo.css`, `src/demos/saffron/data.ts`, `src/demos/saffron/SaffronPage.test.tsx`.

**Interfaces:** default export, root `.demo.demo-saffron`; fonts `@fontsource/cormorant-garamond/500.css`, `600.css`, `@fontsource/work-sans/400.css`, `500.css`, `600.css`; `useDocumentMeta('Saffron · Showcase demo', ...)`.

**Build (spec 11.4):** World: charcoal `#191614`, text `#F3EDE4`, saffron `#E0A128`, olive `#3A3F2A`. Sections: hero, story, menu tablist (`Small plates`, `Wood-fired`, `Desserts`) with dishes and prices from `data.ts`, hours and location block, reservation form (name, date, time, party size 1-8) with validation and a demo confirmation summary showing the entered values plus "Demo reservation only, no table is actually booked.", dish-card gallery strip, footer.

**Tests:** switching tabs shows the matching dishes and updates `aria-selected`; empty submit shows validation messages with `role="alert"`; valid submit shows the confirmation summary containing the entered name, party size, date and time; "Make another reservation" returns to the form.

### Task 10: Mono demo (portfolio)

**Files:**
- Replace: `src/demos/mono/MonoPage.tsx`; Create: `src/demos/mono/demo.css`, `src/demos/mono/data.ts`, `src/demos/mono/MonoPage.test.tsx`.

**Interfaces:** default export, root `.demo.demo-mono`; fonts `@fontsource/space-grotesk/500.css`, `600.css`, `700.css`, `@fontsource/newsreader/400.css`, `500.css`; `useDocumentMeta('Mono · Showcase demo', ...)`.

**Build (spec 11.5):** World: paper `#FAFAF7`, ink `#111111`, cobalt `#1F3BFF`, black and white editorial. 6 fictional projects in `data.ts` with category (`Identity`, `Digital`, `Editorial`), summary, year, and CSS/SVG art. Sections: statement, selected work list (buttons) with a preview pane that updates on hover and focus, category filter chips with visible count, three case study blocks (problem, role, outcome, fictional demo content), about, contact (`studio@mono.demo`), footer.

**Tests:** focusing a project button updates the preview heading; mouse enter updates it too; category filter narrows the list and updates the count; empty-category case not needed because every category has at least one project; contact link renders.

### Task 11: Relay demo (AI support assistant)

**Files:**
- Replace: `src/demos/relay/RelayPage.tsx`; Create: `src/demos/relay/demo.css`, `src/demos/relay/data.ts`, `src/demos/relay/RelayPage.test.tsx`.

**Interfaces:** default export, root `.demo.demo-relay`; fonts `@fontsource/sora/600.css`, `700.css`, `@fontsource/inter/400.css`, `500.css`, `600.css`, `@fontsource/jetbrains-mono/400.css`; `useDocumentMeta('Relay · Showcase demo', ...)`; exports `REPLY_DELAY_MS = 600` from `data.ts`.

**Build (spec 11.6):** World: `#F4F3FF` bg, ink `#15132B`, violet `#5B3DF5`, mint `#5EEAD4`. Sections: hero with pitch and live chat widget, capability cards, how-it-works, persona selector (`Billing`, `Technical`, `Onboarding`) that changes welcome text and suggested prompts, integrations text chips, pricing tiers, trust note `Demo answers are generated locally in your browser.` Chat: local intent matching in `data.ts` over canned answers (pricing, setup/integrations, billing/refund, human handoff, fallback), suggested prompt chips submit, typing indicator, typewriter reveal (instant under `prefers-reduced-motion`), message history, reset button, ignored empty submit, form submit on Enter.

**Tests (fake timers):** sending `How much does it cost?` shows typing indicator, then after `REPLY_DELAY_MS` a bot answer mentioning pricing; clicking a suggestion sends it; persona switch updates suggestions and welcome text; reset clears messages to the initial welcome; empty submit adds nothing.

### Task 12: Fieldnote demo (SEO guide site)

**Files:**
- Replace: `src/demos/fieldnote/FieldnotePage.tsx`; Create: `src/demos/fieldnote/demo.css`, `src/demos/fieldnote/data.ts`, `src/demos/fieldnote/FieldnotePage.test.tsx`.

**Interfaces:** default export, root `.demo.demo-fieldnote`; fonts `@fontsource/source-serif-4/400.css`, `600.css`, `700.css`, `@fontsource/public-sans/400.css`, `500.css`, `600.css`; `useDocumentMeta('Fieldnote · Showcase demo', ...)`.

**Build (spec 11.7):** World: warm white `#FFFDF8`, forest ink `#1E2A23`, clay `#B4532A`, sage `#DDE5DA`. Hub: featured guide, article cards with topics, search input, topic chips. Article view (in-page state): long-form guide with H1/H2/H3 hierarchy, sticky table of contents, callouts, comparison table, FAQ accordion, sources list, reading progress bar, and an "SEO under the hood" toggle panel showing meta title, meta description, canonical `https://fieldnote.example/guides/heat-pumps`, OG preview card and JSON-LD snippet; also render the real `<script type="application/ld+json">` for the article. Back to all guides control. Smooth scroll and scrollspy respect reduced motion; guard IntersectionObserver for jsdom.

**Tests:** opening the featured guide shows its H1 and TOC links; topic chip filters cards; gibberish search shows `No guides match`; SEO panel toggle reveals the meta title and description; FAQ toggles; back control returns to the hub.

### Task 13: Tempo demo (fitness timetable and booking)

**Files:**
- Replace: `src/demos/tempo/TempoPage.tsx`; Create: `src/demos/tempo/demo.css`, `src/demos/tempo/data.ts`, `src/demos/tempo/TempoPage.test.tsx`.

**Interfaces:** default export, root `.demo.demo-tempo`; fonts `@fontsource/anton/400.css`, `@fontsource/dm-sans/400.css`, `500.css`, `700.css`; `useDocumentMeta('Tempo · Showcase demo', ...)`.

**Build (spec 11.8):** World: off-white `#F7F5F2`, ink `#111214`, cobalt `#1F4BFF`, yellow `#FFD23F`, with ink bands. Deterministic timetable in `data.ts`: Mon-Sun classes (id, day, time, title, type in `Strength | HIIT | Yoga | Cycle`, instructor, spots), 4 instructors, 3 pass options. Sections: hero with next-class callout, type filter chips, instructor select, weekly timetable, instructor cards, class detail dialog (`role="dialog"`, spots left, `Reserve spot` or `Cancel booking`), `My bookings` list with count and cancel buttons, passes, footer. Booking state in component memory; spots left = total minus bookings; empty state `No classes booked yet.`

**Tests:** type filter hides other types; instructor select filters; reserve adds to My bookings, decrements spots left and flips the button; cancel frees the spot and removing the last booking shows the empty state; Escape closes the dialog and returns focus to the class button.

### Task 14: Browser E2E and final verification

**Files:**
- Create: `e2e/verify.mjs` (headless Chrome checks, reusing the workspace `cdp-run.js` API from `~\.claude\skills\deploy-and-verify\cdp-run.js`; read that skill file first) or report if delegated to the workspace `e2e` agent.

**Steps:**
- [ ] Run `npm test`, `npm run typecheck`, `npm run build`; confirm `dist/404.html`, `dist/.nojekyll`, `dist/sitemap.xml` behavior.
- [ ] Start `npm run preview -- --port 4173 --strictPort` in the background and run checks against `http://localhost:4173`:
  - home loads, title set, zero console errors, zero failed requests; `h1` matches the pinned text.
  - theme toggle flips `data-theme` and persists across reload.
  - cold load of `/work/pulse`, `/work/north-supply` and the other six slugs renders the demo with the showcase bar, zero console errors; one interaction per demo (pricing toggle Atlas, range chip Pulse, add to cart North Supply, menu tab Saffron, project filter Mono, send message Relay, open guide Fieldnote, reserve class Tempo).
  - `/work/does-not-exist` shows `Page not found`.
  - 360px viewport: no horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`) on home and each demo; is also true at 1280px.
  - preview load: the gallery's iframe previews resolve (no 404s).
- [ ] Fix any failures and rerun the affected checks; do not weaken tests.
- [ ] Scan `src` for em dashes and stray hardcoded emails/domains other than in `src/site.config.ts`; report the scan result.

## Self-Review Notes

- Spec coverage checked against sections 4-17: routes, config, tokens, fonts, measured overlay, 8 demos with pinned sections and interactions, SEO metadata, sitemap, 404 fallback, Pages workflow, README, verification. Every demo behavior listed in the spec has a test in its task; the five Review Focus items map to Tasks 2, 4, 7, 8, 12, 13, 14.
- Commit steps are intentionally omitted: workspace rules forbid committing without the user's ask; all work stays uncommitted in the working tree until the user confirms.
- Config path is `src/site.config.ts` everywhere; socials with empty URL are hidden; North Supply checkout shows a demo notice and keeps the cart; the Pages base path is derived from the repository name at run time.
