# Landing redesign Floor audit: The Wall (Chalk & Carmine)

Date: 2026-12-26
Spec: `docs/superpowers/specs/2026-12-26-landing-redesign.md`
Method: manual audit of the 16 Hallmark Floor rules against the final tree.

Limitations: the Hallmark install at `~/.agents/skills/hallmark` contains only `SKILL.md`. `references/`, `theme.mjs`, `sloplint.mjs` and `gates.md` are absent, so the theme deal/draw, scaffold, log, stamp generator and `sloplint --render` sweep were not run. The stamp in `src/styles/home.css:1` and `src/styles/tokens.css:1` is manual, followed by the critique line and waivers line. Waivers: none. `--font-mono` and demo-shell rules in `src/styles/site.css` are legacy shared chrome for the 404 page and demo bar, not landing styles.

Verification run:
- `npm test`: 29 files, 128 tests passed.
- `npm run typecheck`: passed.
- `npm run build`: passed.
- Browser checks via `cdp-run.js` at 1280x800 (light and dark) and 360x800, plus widths 768, 1024, 1440, 1920: no horizontal scroll, hero headline/sentence/actions and first wall row visible at 1280x800, accessible menu open at 360.
- Screenshots: `~/AppData/Local/Temp/opencode/shots/redesign/light-1280x800.png`, `dark-1280x800.png`, `mobile-360x800.png`, `full-page-light.png`, `full-page-dark.png`.
- Grep: no `Archivo` outside the guard test, no `IBM Plex` outside the legacy `--font-mono` token and guard test, no `transition: all`, no `100vw`, no `#F5C400`, no `.drafting-overlay`/`.dim-tag` in production landing files, no `text-transform: uppercase` in `home.css` (only demo shell and 404 legacy rules in `site.css`), no em or en dash in landing TSX/CSS/HTML.

## Floor rules

1. **Every colour and font through a token declared at `:root` or a theme block.** PASS.
   Evidence: `src/styles/tokens.css:1-96` declares light, dark and band tokens plus `--font-display` and `--font-body`. `src/styles/home.css` has no hex, `rgb()`, or literal `font-family` values; guard test `src/styles/home.test.ts:60-72`. Fonts imported in `src/main.tsx:4-7`.

2. **Never `transition: all`; never animate `width`, `height`, `top` or `left`.** PASS.
   Evidence: only colour/outline/decorations transition at `src/styles/home.css:63,90,199,306,563,668`; grep for `transition: all` returns nothing; guard test `src/styles/home.test.ts:39-55`.

3. **Never one italic word inside a roman heading.** PASS.
   Evidence: no `font-style` in `src/styles/home.css` or `src/styles/tokens.css`; headings are roman Fraunces 500 at `src/styles/home.css:20-30`; hero H1 is a single plain string at `src/components/Hero.tsx:7-9`.

4. **`overflow-x: clip` on both `html` and `body`; never `hidden`, never `100vw`.** PASS.
   Evidence: `src/styles/base.css:7-9` (`html`), `src/styles/base.css:24-27` (`body`); no `100vw` in landing CSS; `.live-frame` uses `overflow: clip` at `src/styles/home.css:302`. Demo `.not-found` retains its pre-existing `overflow: hidden` outside landing scope (`src/styles/site.css:8`).

5. **Image-bearing grid tracks use `minmax(0, 1fr)`; display heads carry `overflow-wrap: break-word; min-width: 0`.** PASS.
   Evidence: wall grid `src/styles/home.css:272-276` (`repeat(12, minmax(0, 1fr))`) and mobile single column `src/styles/home.css:756-758`; head rules `src/styles/home.css:20-30` include `overflow-wrap: break-word`, `min-width: 0`, `text-wrap: balance`; frame `aspect-ratio: 16 / 10` at `src/styles/home.css:301`.

6. **Every interactive element has instant `:focus-visible`.** PASS.
   Evidence: base rule `src/styles/base.css:86-89` with `--focus-ring` from `src/styles/tokens.css:61`; whole-card focus ring `src/styles/home.css:294-297`; ink band ring override `src/styles/home.css:584-586`; no transition on `outline`.

7. **Every animation has a `prefers-reduced-motion: reduce` fallback; content visible without hidden-until-JS blocks.** PASS with note.
   Evidence: reduced-motion rule `src/styles/base.css:125-133`; smooth scroll gated at `src/styles/base.css:18-20`. Landing has no entrance, reveal, parallax or keyframe animation (`home.css` has no `animation` via grep). Note: the site is a client-rendered SPA, so rendering itself requires JS, as recorded in the spec risks; this redesign adds no JS-gated visibility.

8. **No invented metric, testimonial, logo wall or case-study count.** PASS.
   Evidence: copy uses only repo facts (`src/components/Hero.tsx:8-11`, `src/components/ShowcaseGallery.tsx:8-9`, eight demos from `src/demo-registry.ts`). No metrics, testimonials, client logos or placeholder photos in `src/pages/Home.tsx:20-31`; footer states demo brands are fictional (`src/components/Footer.tsx:70`).

9. **No eyebrow; no tracked-capitals or small-caps labels; labels, captions, tags and nav links are body face, a step smaller, sentence case, untracked.** PASS.
   Evidence: nav links `src/styles/home.css:159-167` body face, 1rem, weight 500, no tracking; footer headings `src/styles/home.css:627-637` Public Sans 500 0.9375rem, `letter-spacing: 0`, `text-transform: none`; caption link `src/styles/home.css:351-362`; no `text-transform: uppercase` in `home.css`; guard test `src/styles/home.test.ts:74-88`.

10. **No middle-dot meta strings, arrows glued to link text, or decorative status dots.** PASS.
    Evidence: wall meta uses comma-separated spans `src/components/ShowcaseGallery.tsx:25-27`; caption link text is plain "Open live demo" `src/components/ShowcaseGallery.tsx:28`; hero secondary is plain "Try the demos" `src/components/Hero.tsx:17-19`; contact status and location are separate lines `src/components/ContactBand.tsx:20-21`; no dot markers in `home.css`.

11. **No purple-blue gradient, card-in-card, emoji icon or hand-drawn browser window.** PASS.
    Evidence: no `gradient` or `box-shadow` in `src/styles/home.css`; wall card is one link with a directly hung frame (`src/components/ShowcaseGallery.tsx:15-30`, `src/styles/home.css:278-321`); full-bleed demo previews with no browser bar (`.plate__bar` removed, test `src/components/ShowcaseGallery.test.tsx:36-49`); no emoji in landing components.

12. **Hero headline, one sentence and primary action visible at 1280x800 without scrolling.** PASS.
    Evidence: measured in headless Chrome at 1280x800: H1 top 116 bottom 268, sentence bottom 352, primary button bottom 430, wall first frame top 554, viewport height 800; screenshot `light-1280x800.png`. CSS `src/styles/home.css:217-247`.

13. **About 80 words on any one screen; hero text is headline, one sentence and actions.** PASS.
    Evidence: hero rendered content is H1, one sentence (`src/components/Hero.tsx:8-12`) and two actions (`src/components/Hero.tsx:14-19`); About copy is roughly 76 words in `src/components/AboutSpec.tsx:1-29` (paragraph plus three short principles), no capability table (`AboutSpec.test.tsx`).

14. **Container capped and centred; at 1920 gutters grow, measure and grids do not.** PASS.
    Evidence: `--max-width: 1360px` at `src/styles/tokens.css:46`; `.container` `max-width: var(--max-width); margin: 0 auto; padding-inline: var(--gutter)` at `src/styles/home.css:6-12`; browser check: container width 1360 at 1440 and 1920, left 273 at 1920; widths 1024, 1440, 1920 no horizontal scroll.

15. **First non-empty line of CSS is the Hallmark stamp, then critique, then waivers, within the first 40 lines.** PASS.
    Evidence: `src/styles/home.css:1-3` and `src/styles/tokens.css:1-3` carry the manual stamp, critique and waiver lines, verified by guard test `src/styles/home.test.ts:28-36`.

16. **Run `sloplint --render` before hand-back.** NOT RUN (unavailable).
    Evidence: Hallmark `scripts/` directory is absent (`references/`, `theme.mjs`, `sloplint.mjs`, `gates.md` missing). Manual audit and browser screenshot verification used instead; waivers line records the omission.

## Summary

Floor: 15 PASS, 1 NOT RUN (rule 16, tool unavailable), 0 FAIL. Waivers: none. Manual stamp used because Hallmark scripts and references are missing.
