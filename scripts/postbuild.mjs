import { copyFileSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

function escapeXml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function buildSitemap(domain, slugs) {
  const trimmed = String(domain ?? '')
    .trim()
    .replace(/\/+$/, '');
  if (!trimmed) return '';
  const urls = [`${trimmed}/`, ...slugs.map((slug) => `${trimmed}/work/${slug}`)];
  const entries = urls.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}

function readDomain(configSource) {
  const match = configSource.match(/domain\s*:\s*(['"])(.*?)\1/);
  return match ? match[2] : '';
}

function readSlugs(registrySource) {
  const slugs = [];
  const pattern = /slug\s*:\s*(['"])([^'"]+)\1/g;
  let match;
  while ((match = pattern.exec(registrySource)) !== null) {
    if (!slugs.includes(match[2])) slugs.push(match[2]);
  }
  return slugs;
}

export function runPostbuild({ root } = {}) {
  const projectRoot = root ?? resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const dist = join(projectRoot, 'dist');

  copyFileSync(join(dist, 'index.html'), join(dist, '404.html'));
  writeFileSync(join(dist, '.nojekyll'), '');

  const configSource = readFileSync(join(projectRoot, 'src/site.config.ts'), 'utf8');
  const registrySource = readFileSync(join(projectRoot, 'src/demo-registry.ts'), 'utf8');
  const domain = readDomain(configSource);
  const slugs = readSlugs(registrySource);

  if (domain) {
    writeFileSync(join(dist, 'sitemap.xml'), buildSitemap(domain, slugs));
    console.log(`postbuild: wrote dist/sitemap.xml with ${slugs.length + 1} URLs`);
  } else {
    console.log('postbuild: skipped dist/sitemap.xml because siteConfig.domain is empty');
  }

  console.log('postbuild: copied dist/index.html to dist/404.html and wrote dist/.nojekyll');
}

const isDirectRun =
  Boolean(process.argv[1]) && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;

if (isDirectRun) {
  runPostbuild();
}
