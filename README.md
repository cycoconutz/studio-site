# studio-site

A nameless, config-driven full-stack services site with eight live showcase demos. It is a static single-page app built with Vite, React, TypeScript and plain CSS tokens. Fonts are self-hosted through `@fontsource`, the artwork is inline SVG and CSS, and nothing is requested from an external host at runtime.

## What is here

- `/`: the main services page. It has a sticky header with theme toggle, a drafting-sheet hero with ruler and dimension annotations, a six-cell service matrix, a gallery of eight live demo previews, a four-step process timeline, an about spec sheet, a contact band and a footer.
- `/work/<slug>`: eight full-page showcase demos, each with its own visual world and scoped CSS. The current slugs are `atlas`, `pulse`, `north-supply`, `saffron`, `mono`, `relay`, `fieldnote` and `tempo`.
- `*`: a not found page.
- Light and dark themes with a persisted toggle. The stored theme is applied before first paint.
- Per-route document titles and descriptions, JSON-LD for the service on the home page, `robots.txt`, and a sitemap generated at build time when a domain is configured.

## Commands

```bash
npm install
npm run dev
npm test
npm run typecheck
npm run build
npm run preview
```

`npm run build` typechecks, builds the static bundle, then runs `scripts/postbuild.mjs`. The postbuild step copies `dist/index.html` to `dist/404.html` for deep links on static hosts, writes `dist/.nojekyll`, and writes `dist/sitemap.xml` only when `siteConfig.domain` is set.

## Photos

Showcase demo photos are sourced from [StockSnap.io](https://stocksnap.io/) under the CC0 license (public domain, no attribution required). Every photo is downloaded and optimized to WebP at build time, stored under `public/photos/`, and served locally, so the built site makes no external image requests.

- `npm run photos` reads `scripts/photos.manifest.json`, downloads any missing 960w sources into a local cache under `node_modules/.cache/`, crops and resizes them with sharp, and regenerates `public/photos/<demo>/<name>.webp`, `src/photos.ts` and `PHOTO-CREDITS.md`.
- `node scripts/fetch-photos.mjs --check` verifies every manifest entry has a local WebP file with the expected dimensions and that the generated metadata is current. It makes no network requests.
- `PHOTO-CREDITS.md` lists the source page, title, author and license for every photo.
- `src/lib/photo.tsx` exposes `photoSrc(key)` and the `<Photo />` component, which applies the site base path, width and height, async decoding and lazy loading by default.

## Project structure

```
index.html                 document shell, metadata and pre-paint theme script
vite.config.ts             Vite, React plugin, base path and Vitest config
scripts/postbuild.mjs      404 fallback, .nojekyll and sitemap generation
public/                    favicon, robots.txt and social preview image
src/
  main.tsx                 font imports, tokens and app mount
  App.tsx                  routes
  site.config.ts           single source for identity, contact, availability and domain
  demo-registry.ts         ordered demo metadata and lazy route components
  hooks/                   theme and document metadata hooks
  components/              header, footer, sections, gallery, demo shell and overlay
  pages/                   home and not found
  demos/<slug>/            one folder per demo route
  styles/                  tokens, base reset and main site CSS
  test/                    setup, render helper and postbuild tests
.github/workflows/         GitHub Pages deploy workflow
```

## Make it yours

Open `src/site.config.ts`. It is the only place identity, contact, availability and domain values live.

1. Set `brand.name` to your name or studio name. When it is empty, the header and footer show `brand.descriptor` (`Full-stack developer`). Update `brand.descriptor` to change that fallback tagline.
2. Set `contact.email` to the real address. The contact band and footer read it from config.
3. Set `contact.ctaLabel` if you want different call-to-action copy.
4. Fill in `contact.socials` entries by adding a URL. Entries with an empty `url` are not rendered at all, so there are no dead links.
5. Update `availability.status` and `availability.location` as needed.

No component hardcodes a brand name, email address or URL. Rebranding is a one-file edit.

## Use your own domain later

The site works on the free `https://<user>.github.io/<repo>/` address with no changes because Vite's `base` is derived from `VITE_BASE` at build time and the postbuild step writes a `404.html` fallback.

To attach a custom domain:

1. In the repository Settings, open Pages, then add the custom domain under Custom domain.
2. If the domain is external, add a `CNAME` file to `public/` with the domain name, or add the DNS records GitHub Pages asks for.
3. Set `domain` in `src/site.config.ts` to the full origin, for example `https://your-domain.com`.
4. Commit and push. The workflow rebuilds the site, and the postbuild step writes `dist/sitemap.xml` with the home page and one URL per demo route. The JSON-LD on the home page also picks up the URL.

## Deploy

The workflow in `.github/workflows/deploy.yml` runs on every push to `main` and on manual dispatch. It installs with `npm ci`, builds with `VITE_BASE` set to `/<repository-name>/`, uploads `dist/` and deploys it to GitHub Pages.

The first time you deploy:

1. Push the repository to GitHub with `main` as the default branch.
2. In Settings, open Pages and set Source to GitHub Actions.
3. Push to `main` or run the workflow from the Actions tab.

The repository name is read at run time from `github.event.repository.name`, so no account or repository name is hardcoded in the workflow. Do not commit or deploy until the owner confirms.
