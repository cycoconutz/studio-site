import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Photo, photoSrc } from './photo';
import { photos, type PhotoKey } from '../photos';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

type ManifestEntry = {
  key: PhotoKey;
  demo: string;
  name: string;
  sourcePage: string;
  sourceImage: string;
  title: string;
  author: string;
  license: string;
  subject: string;
  crop: { width: number; height: number; fit: string; position: string };
  output: string;
};

const manifest = JSON.parse(
  readFileSync(resolve(ROOT, 'scripts/photos.manifest.json'), 'utf8')
) as ManifestEntry[];

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('photo manifest and generated files', () => {
  it('keeps the manifest and photo map in sync', () => {
    const manifestKeys = manifest.map((entry) => entry.key).sort();
    const photoKeys = (Object.keys(photos) as PhotoKey[]).sort();
    expect(photoKeys).toEqual(manifestKeys);
    for (const entry of manifest) {
      expect(entry.license).toBe('CC0');
      expect(entry.output).toBe(`public/photos/${entry.demo}/${entry.name}.webp`);
      expect(photos[entry.key]).toEqual({
        file: `photos/${entry.demo}/${entry.name}.webp`,
        width: entry.crop.width,
        height: entry.crop.height
      });
    }
  });

  it('has a real WebP file on disk for every key with matching dimensions', async () => {
    for (const entry of manifest) {
      const file = resolve(ROOT, 'public', photos[entry.key].file);
      expect(existsSync(file), `${entry.key} missing at ${file}`).toBe(true);
      expect(statSync(file).size).toBeGreaterThan(0);
      const meta = await sharp(file).metadata();
      expect(meta.format, entry.key).toBe('webp');
      expect(meta.width, entry.key).toBe(photos[entry.key].width);
      expect(meta.height, entry.key).toBe(photos[entry.key].height);
    }
  });
});

describe('photoSrc', () => {
  it('prefixes files with the default base path', () => {
    const result = photoSrc('north-supply/hero');
    expect(result).toEqual({
      src: '/photos/north-supply/hero.webp',
      width: 960,
      height: 600
    });
  });

  it('honours a non-root BASE_URL with or without a trailing slash', () => {
    vi.stubEnv('BASE_URL', '/studio-site/');
    expect(photoSrc('tempo/instructor-1').src).toBe(
      '/studio-site/photos/tempo/instructor-1.webp'
    );
    vi.stubEnv('BASE_URL', '/studio-site');
    expect(photoSrc('tempo/instructor-1').src).toBe(
      '/studio-site/photos/tempo/instructor-1.webp'
    );
  });
});

describe('Photo', () => {
  it('renders a required alt, dimensions and lazy loading defaults', () => {
    const { container } = render(
      <Photo id="north-supply/hero" alt="Couple beside a tent in an autumn meadow" />
    );
    const img = screen.getByRole('img', { name: 'Couple beside a tent in an autumn meadow' });
    expect(img).toHaveAttribute('src', '/photos/north-supply/hero.webp');
    expect(img).toHaveAttribute('width', '960');
    expect(img).toHaveAttribute('height', '600');
    expect(img).toHaveAttribute('loading', 'lazy');
    expect(img).toHaveAttribute('decoding', 'async');
    expect(img).toHaveAttribute('draggable', 'false');
    expect(img).not.toHaveAttribute('aria-hidden');
    expect(container.querySelector('img')).toBe(img);
  });

  it('supports decorative images with empty alt and hidden from assistive tech', () => {
    const { container } = render(
      <Photo id="saffron/gallery-cocktail" decorative className="tile" style={{ opacity: 0.5 }} />
    );
    const img = container.querySelector('img');
    expect(img).not.toBeNull();
    expect(img).toHaveAttribute('alt', '');
    expect(img).toHaveAttribute('aria-hidden', 'true');
    expect(img).toHaveAttribute('class', 'tile');
    expect(img?.getAttribute('style')).toContain('opacity');
  });

  it('passes through eager loading, fetch priority, sizes and className', () => {
    render(
      <Photo
        id="fieldnote/featured"
        alt="Solar panels on a house roof"
        loading="eager"
        fetchPriority="high"
        sizes="(min-width: 720px) 720px, 100vw"
        className="hero-photo"
      />
    );
    const img = screen.getByRole('img', { name: 'Solar panels on a house roof' });
    expect(img).toHaveAttribute('loading', 'eager');
    expect(img).toHaveAttribute('fetchpriority', 'high');
    expect(img).toHaveAttribute('sizes', '(min-width: 720px) 720px, 100vw');
    expect(img).toHaveAttribute('class', 'hero-photo');
  });
});

function typeChecks() {
  // @ts-expect-error alt is required unless decorative is true
  return <Photo id="north-supply/hero" />;
}

void typeChecks;
