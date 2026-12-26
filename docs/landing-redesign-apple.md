# Landing redesign: apple-design variant

Variant folder: `studio-site-variants/apple`
Skill: `~/.agents/skills/apple-design/SKILL.md` (read in full, no other skill loaded)
Baseline it replaces: the "drafting sheet" landing page (rulers, ticks, pointer coordinate readout, hairline matrix).
Live dev URL: `http://localhost:5176/` (`npx vite --port 5176 --strictPort`, left running)

## Direction

"Quiet glass": an Apple product-page calm around a working developer showcase.

- Light theme is a soft gray canvas (`#F5F5F7`) with white bands and cards; dark theme is true black (`#000000`) with graphite surfaces and a fixed dark ink panel for the contact CTA. Accent is a single blue (`#0071E3`) with a blue to violet gradient used only on the second half of the headline.
- Type is self-hosted Inter with the platform UI stack behind it. Tracking changes with size (display `-0.042em`, section headings `-0.032em`, card titles `-0.026em`, body `-0.008em`, small labels `0` to `+0.02em`) and leading tightens as size grows. No mono labels on the landing page; the demo bar keeps its mono system text.
- The header is a floating translucent pill that sits over the page. Content scrolls underneath, and the bar gains a deeper shadow once content passes below it. The mobile menu is a glass sheet that materialises from the top right with scale and blur, closes on Escape, and returns focus to the menu button.
- The showcase is a horizontal "shelf" of eight large live previews with soft screen shadows. It can be dragged with 1:1 pointer tracking, flicked with momentum projection, scrubbed with horizontal wheel or trackpad, moved with arrow buttons, dots or arrow keys, and grabbed mid-flight without a jump.
- Sections follow the baseline narrative but not its layout: hero, work shelf, six-tile bento services (with one dark "AI integration" tile), four-step process, about with a capability card, ink contact panel, footer.

## What came from the skill

| Skill section | Applied as |
| --- | --- |
| 1. Response, kill latency | Press feedback on pointer-down (`:active` scale 0.97 to 0.92 on pills, buttons, arrows, dots) with short transitions; no debounce or artificial delay on input. |
| 2, 3. Direct manipulation and interruptibility | `src/lib/shelf.ts` plus the pointer handlers in `ShowcaseGallery.tsx`: Pointer Events with capture, an 8px threshold, rebase at threshold so there is no jump, live position kept in refs, spring started from the presentation value when grabbed mid-flight. |
| 4. Springs | `advanceSpring`: unit-mass spring with Apple-style `response` (0.42s) and `dampingRatio` (1.0, critically damped, no overshoot), sub-stepped at 1/240s, dt clamped at 0.1s. |
| 5. Velocity handoff | Release velocity from `trackVelocity` is passed as the spring's initial velocity, so drag and settle share one motion. |
| 6. Momentum projection | `project(v, 0.998)` then `nearestStopIndex`; a flick from rest lands on the projected stop, a drag that rested snaps to the nearest stop. |
| 9. Rubber-banding | `rubberband(overshoot, width, 0.55)` resists past the first and last stop; release springs back. |
| 10. Gesture details | 8px hysteresis, click suppression after a real drag, press without drag resumes the active stop, vertical wheel stays native (`touch-action: pan-y`, only horizontal deltaX is captured). |
| 12. Materials and depth | Header pill, hero status pill and mobile menu use `backdrop-filter: blur() saturate()` with a bright inset top edge; shadow deepens when content scrolls under the bar; no stacked light-on-light translucency. |
| 14. Reduced motion and accessibility | `prefers-reduced-motion` removes springs, momentum projection, hover translation and menu blur/scale, replaces theme flipping with a 450ms colour ease (skipped under reduced motion), `prefers-reduced-transparency` makes glass solid, `prefers-contrast: more` adds defined borders. |
| 15. Typography | Size-specific tracking and leading, weight plus size hierarchy, balanced wrapping on headings, self-hosted Inter with the platform stack as fallback. |
| 16. Foundations | Purpose (shelf first after the hero), agency (drag, wheel, buttons, dots, keys, focus-follows-card), familiarity (carousel with dots and arrows), craft (optical alignment, 24px dot targets, visible focus, ink-panel focus colour). |

## What was decided beyond the skill

The skill is a principles document, so art direction, palette, layout and copy were decided here:

- Palette, radius scale, shadow tokens and the alternating white band rhythm.
- Layout and section order, with the live work shelf moved directly under the hero because the brief's one job is to prove shipped work within the first screen and first scroll.
- Copy: hero subline, kicker labels, shelf instructions, "Drag, swipe or use the arrow keys" hint, aside edits ("Every screen below is a working route, not a screenshot"). Headings for services, process and about were kept or reworded without adding any new claims, metrics, clients or testimonials.
- Bento tile spans and the dark AI tile with a radial glow; ink contact panel with status pill and email link; brand mark as an unbranded blue rounded square with a white ring and dot.
- Removed the drafting overlay, dimension readout and ruler ticks entirely, plus the components and test that only served them (`DraftingOverlay`, `DimensionTag`).
- Added `scrolling="no"` on preview iframes so demo pages do not show inner scrollbars inside the shelf cards (the baseline previews did).

## Conflicts with the skill and how they were handled

- The skill suggests the platform system font first. This site is judged from cross-platform screenshots and ships self-hosted fonts only, so Inter (already installed via `@fontsource`) is first with the system stack behind it. On macOS and Windows the fallback stack remains intact if Inter fails to load.
- The skill mentions Motion/Framer Motion for springs. No new dependency could be installed, so the spring, projection and rubber-band math is hand-written in `src/lib/shelf.ts` and unit tested.
- A full-screen drag-scroll of the page or a modal sheet was not added: it would fight normal page scrolling and the single-page narrative. The fluid gesture work is concentrated on the shelf, where direct manipulation earns its place, plus press states, glass materials and the mobile menu everywhere else.
- Sound and haptics (section 13) were skipped: not available on the web without new assets and not appropriate for a services landing page.

## Files changed

- `src/lib/shelf.ts` (new) and `src/lib/shelf.test.ts` (new)
- `src/components/ShowcaseGallery.tsx` (rewritten as the draggable shelf), `src/components/ShowcaseGallery.test.tsx`
- `src/components/Header.tsx`, `Footer.tsx`, `Hero.tsx`, `ThemeToggle.tsx`, `ServiceMatrix.tsx`, `ProcessTimeline.tsx`, `AboutSpec.tsx`, `ContactBand.tsx`
- `src/components/DraftingOverlay.tsx`, `DraftingOverlay.test.tsx`, `DimensionTag.tsx` (deleted)
- `src/pages/Home.tsx`, `src/pages/Home.test.tsx`
- `src/hooks/useTheme.ts`, `src/components/ThemeToggle.test.tsx`, `src/components/Hero.test.tsx`, `Header.test.tsx`
- `src/styles/tokens.css`, `src/styles/base.css`, `src/styles/site.css`, `src/styles/tokens.test.ts`
- `src/main.tsx` (Inter 400 to 800 via `@fontsource/inter`)
- `index.html` (theme-color meta only; title and description kept)
- `docs/landing-redesign-apple.md` (this file)

Not touched: `src/site.config.ts`, `src/demos/**`, `src/demo-registry.ts`, `src/components/DemoShell.tsx`, `src/components/DemoRoute.tsx`, `src/photos.ts`, `src/lib/photo.*`, `scripts/**`, `public/**`, `node_modules`. Verified identical to the baseline copy with `diff -rq`.

## Verification

Commands run in `studio-site-variants/apple`:

| Check | Result |
| --- | --- |
| `npm test` | 28 files, 130 tests passed (baseline 28 files, 114 tests). One earlier run hit a transient Vitest worker fork error while the three variants were running in parallel; two later runs passed cleanly. |
| `npm run typecheck` | passed (`tsc --noEmit`) |
| `npm run build` | passed (`vite build` plus postbuild: 404.html and .nojekyll written, sitemap skipped because domain is empty) |
| `curl http://localhost:5176/` | 200, dev server left running |

### Skill scripts and checks

The apple-design skill ships no scripts; it is guidance only. Its before/after reference URL was not fetched. The checks that matter were translated into automated tests and browser assertions:

- Unit tests for the skill math: momentum projection, rubber-banding, projected nearest stop, stale-window velocity returning zero, critically damped spring convergence without overshoot, velocity handoff from the live position, dt clamp.
- Component tests: shelf carousel role, 8 dots, prev/next `aria-disabled`, dot navigation, live region "Pulse, 2 of 8", arrow keys, focus-follows-card, drag state toggling; header scrolled state, Escape handling, link closes menu; theme ease attribute skipped under reduced motion.
- Token tests: light and dark tokens, `--max-width: 1120px`, AA contrast for text, muted, accent-text and accent pairings across bg, band, surface and tile, and ink panel contrast.

### Browser capture and assertions

Scripts (outside the repo, in the temp workspace):

- `~/AppData/Local/Temp/opencode/shots/redesign/apple-capture.cjs`: CDP capture with fonts ready, shelf stepped through so all eight lazy previews load, scroll sweep, network quiescence, then screenshots. 39 checks, 0 failed. Report at `studio-site-variants/shots/apple/report.json`.
- `~/AppData/Local/Temp/opencode/shots/redesign/apple-drag.cjs` run with `deploy-and-verify/cdp-run.js`: 11 real-browser gesture checks, all passed (1:1 drag, slow drag snapping one stop over, flick to start, release-from-rest snapping to nearest stop, edge resistance 300px gesture to 124px offset and spring back, grab mid-flight with no jump, interrupted spring settling, plain press mid-flight resuming to the active stop).

Capture results:

- Light 1280x800: theme light, body `rgb(245, 245, 247)`, h1 166 to 322px, primary CTA 466 to 516px, secondary CTA 466 to 516px, facts 550 to 578px, header bottom 68px, 8 demo links, 8 of 8 iframes loaded, backdrop filter `blur(20px) saturate(1.8)`, Inter loaded, no console or page errors.
- Dark 1280x800: theme dark, body `rgb(0, 0, 0)`, toggle label "Switch to light theme", no overflow, no console errors.
- Full page light at 1265 wide (viewport minus scrollbar): 5600px tall, no horizontal overflow.
- Mobile 360x800: h1 151 to 276px, primary CTA 445 to 496px, header bottom 64px, no horizontal scroll (345 vs 360 with scrollbar), desktop nav hidden and menu button shown, 8 demo links. Mobile menu opens inside the viewport and Escape closes it and returns focus.
- Width sweep 360, 768, 1024, 1280, 1440, 1920: no horizontal scroll and no unclipped element crossing the viewport edge at any width; reduced-motion run: next control still advances with instant snap (transform `-796px`), menu transition collapsed to ~0s; `/work/pulse` still renders inside the demo bar.

### Screenshots

All under `~/Documents/Default Project/studio-site-variants/shots/apple/`:

- `desktop-light-1280x800.png` (240537 bytes)
- `desktop-dark-1280x800.png` (239519 bytes)
- `full-light.png` (1022618 bytes, 1265x5600)
- `mobile-360x800.png` (118281 bytes)
- extras: `mobile-menu-open-360x800.png`, `shelf-after-drag-1280x800.png`, `width-768.png`, `width-1024.png`, `width-1440.png`, `width-1920.png`, `report.json`

## Limitations and notes

- Lazy previews: only the cards near the shelf viewport load initially (the first two on desktop). The rest load as they enter view through dragging, arrows or dots. This is deliberate for first paint; the capture script warms the shelf so the full-page shot shows loaded previews.
- Preview iframes render at 200 percent width and are scaled to 50 percent, so their internal breakpoint follows the card width. They are non-interactive (`pointer-events: none`, `tabIndex -1`, `aria-hidden`), and each card exposes one clear "Open live demo" link.
- Horizontal wheel and trackpad gestures over the shelf move the shelf; vertical wheel always scrolls the page. Keyboard users move the shelf with arrow keys, Home and End, or by tabbing into cards and buttons.
- The theme change ease briefly applies a global colour transition for 450ms via `data-theme-changing`; it is skipped under reduced motion.
- `og-image.svg` and `favicon.svg` in `public/` were left as shipped; they still carry the baseline yellow mark. Replacing them was outside the landing page scope and would touch shared public assets.
- Demo pages are untouched and keep their own design worlds, fonts and the dark demo bar restyled only through shared tokens.

## Clipping fix and nits (applied after adoption into `studio-site`)

### Cut-off letters in the gradient headline

Cause: `.hero__title-accent` uses `background-clip: text` with inherited `line-height: 1.03`. The background only paints inside the span's box (one 1.03em line), while Inter's glyph ink extends past that box: `g`/`y` descenders below, and tall ascenders above at small sizes. Pixel measurement against a plain-colour control render showed true ink reaching about 5px below the box at 76px in light and 3.7px in dark, with the gradient stopping at the box edge and cutting the `g` bowls flat. At 360 and 768 the ascender ink also reached 0.2 to 0.3px above the box.

Fix in `src/styles/site.css`:

```css
.hero__title-accent {
  --hero-title-bleed: 0.12em;
  padding-block: var(--hero-title-bleed);
  margin-block: calc(-1 * var(--hero-title-bleed));
}
```

The em-based padding grows the paint box above and below the line (9.12px per side at 76px, 3.65px at 30.4px), and equal negative margins cancel the layout effect. After the fix, layout positions are unchanged at 1280 (h1 166 to 322, CTAs 466 to 516, facts 550 to 578, header bottom 68) and 360 (h1 151 to 276, primary CTA 445 to 496, header bottom 64). Measured ink sits inside the paint box at 360, 390, 768, 1024, 1280, 1440 and 1920 in both themes, with 2.7 to 5.7px bottom headroom and 6.9 to 17.5px top headroom, and no clipped rows. Review the 1:1 crops in `studio-site-variants/shots/apple-adopted/`.

No other clipped or truncated text was found at 360, 768, 1024, 1280, 1440 or 1920: the automated scan of text-bearing elements with overflow hidden or clip (skipping the intentionally `visually-hidden` label) is clean, and the light, dark and width screenshots were reviewed.

### Review nits

- Removed the two hardcoded `#64B0FF` dark overrides for the service icon and process marker in `site.css`; both now use the base `color: var(--color-accent-text)` token (`#0066CC` light, `#2997FF` dark, 5.19:1 on the dark tint).
- `.hero__dot` now uses a `--color-success-ring` token: `rgba(36, 138, 61, 0.2)` in light (matching `--color-success: #248A3D`) and `rgba(48, 209, 88, 0.2)` in dark.
- `src/styles/tokens.test.ts` now covers both ring tokens, the absence of `#64B0FF` in `site.css`, and the padded, layout-neutral accent rule: 28 files, 133 tests.

### Browser verification on `http://localhost:5173`

`shots/apple-adopted/report.json`: 51 checks, 0 failed. Covers light and dark 1280x800, full page light (1265x5600), mobile 360x800, theme toggle round trip, eight demo links to `/work/<slug>`, eight loaded preview frames, mobile menu open and Escape, no horizontal scroll and no clipped text at 360/768/1024/1280/1440/1920, reduced-motion shelf step, and `/work/pulse` demos.
