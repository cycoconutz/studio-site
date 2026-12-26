import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const MANIFEST_PATH = join(ROOT, 'scripts/photos.manifest.json');
const CACHE_DIR = join(ROOT, 'node_modules/.cache/studio-photos');
const CREDITS_PATH = join(ROOT, 'PHOTO-CREDITS.md');
const PHOTOS_TS_PATH = join(ROOT, 'src/photos.ts');
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const REFERER = 'https://stocksnap.io/';
const WEBP_QUALITY = 78;

const sleep = (ms) => new Promise((resolveSleep) => setTimeout(resolveSleep, ms));

function loadManifest() {
  const raw = readFileSync(MANIFEST_PATH, 'utf8');
  const manifest = JSON.parse(raw);
  if (!Array.isArray(manifest) || manifest.length === 0) {
    throw new Error('photos.manifest.json must contain a non-empty array');
  }
  const seen = new Set();
  for (const entry of manifest) {
    for (const field of ['key', 'demo', 'name', 'sourcePage', 'sourceImage', 'crop', 'output']) {
      if (!entry[field]) throw new Error(`manifest entry ${entry.key ?? '?'} is missing ${field}`);
    }
    if (seen.has(entry.key)) throw new Error(`duplicate photo key: ${entry.key}`);
    seen.add(entry.key);
    if (entry.license !== 'CC0') throw new Error(`${entry.key} must be licensed CC0`);
  }
  return manifest;
}

function cacheFileFor(entry) {
  const base = decodeURIComponent(new URL(entry.sourceImage).pathname.split('/').pop() || '');
  if (!base || base.includes('/') || base.includes('..')) {
    throw new Error(`bad source image URL for ${entry.key}`);
  }
  return join(CACHE_DIR, base);
}

async function download(url, dest) {
  mkdirSync(dirname(dest), { recursive: true });
  const headers = { 'User-Agent': UA, Referer: REFERER };
  let firstError = null;
  try {
    const res = await fetch(url, { headers, redirect: 'follow' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const bytes = Buffer.from(await res.arrayBuffer());
    if (bytes.length < 500) throw new Error('response too small');
    writeFileSync(dest, bytes);
    return;
  } catch (err) {
    firstError = err;
  }
  try {
    execFileSync(
      'curl',
      ['-fsSL', '--max-time', '60', '-A', UA, '-e', REFERER, url, '-o', dest],
      { stdio: 'pipe' }
    );
  } catch (err) {
    throw new Error(`failed to download ${url}: ${firstError?.message ?? err.message}`);
  }
  if (!existsSync(dest) || statSync(dest).size < 500) {
    throw new Error(`failed to download ${url}: file is empty or missing`);
  }
}

function publicFile(entry) {
  const rel = entry.output.replace(/\\/g, '/').replace(/^public\//, '');
  return rel;
}

function quote(value) {
  return JSON.stringify(value);
}

function buildPhotosTs(manifest) {
  const sorted = [...manifest].sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
  const rows = sorted.map(
    (entry) =>
      `  ${quote(entry.key)}: { file: ${quote(publicFile(entry))}, width: ${entry.crop.width}, height: ${entry.crop.height} },`
  );
  return [
    'export type PhotoMeta = { file: string; width: number; height: number };',
    '',
    'export const photos = {',
    ...rows,
    '} as const satisfies Record<string, PhotoMeta>;',
    '',
    'export type PhotoKey = keyof typeof photos;',
    ''
  ].join('\n');
}

function escapeCell(value) {
  return String(value ?? '').replace(/\|/g, '\\|');
}

function buildCredits(manifest) {
  const lines = [
    '# Photo credits',
    '',
    'All photos in `public/photos/` are sourced from [StockSnap.io](https://stocksnap.io/) and released under the [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/) license. CC0 requires no attribution; this file is kept for provenance and easy review.',
    '',
    'Regenerate the files with `npm run photos`. Verify local outputs without network access with `node scripts/fetch-photos.mjs --check`.',
    '',
    '| Key | Photo title | Author | License | Source |',
    '| --- | --- | --- | --- | --- |'
  ];
  for (const entry of manifest) {
    const author = entry.author || 'Unknown';
    lines.push(
      `| \`${escapeCell(entry.key)}\` | ${escapeCell(entry.title)} | ${escapeCell(author)} | ${escapeCell(entry.license)} | [StockSnap page](${entry.sourcePage}) |`
    );
  }
  lines.push('');
  return lines.join('\n');
}

async function build() {
  const manifest = loadManifest();
  let downloaded = 0;
  let totalBytes = 0;
  for (const entry of manifest) {
    const sourcePath = cacheFileFor(entry);
    if (!existsSync(sourcePath) || statSync(sourcePath).size < 500) {
      await download(entry.sourceImage, sourcePath);
      downloaded += 1;
      await sleep(500);
    }
    const outputPath = join(ROOT, entry.output);
    mkdirSync(dirname(outputPath), { recursive: true });
    const crop = entry.crop;
    await sharp(sourcePath)
      .rotate()
      .resize(crop.width, crop.height, {
        fit: crop.fit || 'cover',
        position: crop.position || 'centre'
      })
      .webp({ quality: WEBP_QUALITY })
      .toFile(outputPath);
    const written = await sharp(outputPath).metadata();
    if (written.width !== crop.width || written.height !== crop.height) {
      throw new Error(
        `${entry.key}: expected ${crop.width}x${crop.height}, got ${written.width}x${written.height}`
      );
    }
    totalBytes += statSync(outputPath).size;
  }
  writeFileSync(PHOTOS_TS_PATH, buildPhotosTs(manifest));
  writeFileSync(CREDITS_PATH, buildCredits(manifest));
  console.log(
    `photos: wrote ${manifest.length} WebP files (${(totalBytes / 1024).toFixed(1)} KB), src/photos.ts and PHOTO-CREDITS.md (${downloaded} sources downloaded)`
  );
}

async function check() {
  const manifest = loadManifest();
  const errors = [];
  const photosTs = existsSync(PHOTOS_TS_PATH) ? readFileSync(PHOTOS_TS_PATH, 'utf8') : '';
  const credits = existsSync(CREDITS_PATH) ? readFileSync(CREDITS_PATH, 'utf8') : '';
  if (!photosTs) errors.push('missing src/photos.ts');
  if (!credits) errors.push('missing PHOTO-CREDITS.md');
  let totalBytes = 0;

  for (const entry of manifest) {
    const outputPath = join(ROOT, entry.output);
    if (!existsSync(outputPath)) {
      errors.push(`${entry.key}: missing ${entry.output}`);
      continue;
    }
    const size = statSync(outputPath).size;
    totalBytes += size;
    if (size === 0) errors.push(`${entry.key}: ${entry.output} is empty`);
    try {
      const meta = await sharp(outputPath).metadata();
      if (meta.format !== 'webp') {
        errors.push(`${entry.key}: expected webp, got ${meta.format}`);
      }
      if (meta.width !== entry.crop.width || meta.height !== entry.crop.height) {
        errors.push(
          `${entry.key}: dimensions ${meta.width}x${meta.height}, expected ${entry.crop.width}x${entry.crop.height}`
        );
      }
    } catch (err) {
      errors.push(`${entry.key}: cannot decode ${entry.output} (${err.message})`);
    }
    const file = publicFile(entry);
    const tsNeedle = `${quote(entry.key)}: { file: ${quote(file)}, width: ${entry.crop.width}, height: ${entry.crop.height} }`;
    if (!photosTs.includes(tsNeedle)) {
      errors.push(`${entry.key}: src/photos.ts is missing or out of date`);
    }
    if (!credits.includes(`\`${entry.key}\``) || !credits.includes(entry.sourcePage)) {
      errors.push(`${entry.key}: PHOTO-CREDITS.md is missing or out of date`);
    }
  }

  if (errors.length > 0) {
    for (const error of errors) console.error(`photos check: ${error}`);
    console.error(`photos check: FAILED with ${errors.length} problem(s)`);
    process.exitCode = 1;
    return;
  }
  console.log(
    `photos check: passed (${manifest.length} files, ${(totalBytes / 1024).toFixed(1)} KB)`
  );
}

if (process.argv.includes('--check')) {
  await check();
} else {
  await build();
}
