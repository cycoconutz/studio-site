import { describe, expect, it } from 'vitest';
import { buildSitemap } from '../../scripts/postbuild.mjs';

describe('buildSitemap', () => {
  it('returns an empty string when no domain is configured', () => {
    expect(buildSitemap('', ['atlas', 'pulse'])).toBe('');
  });

  it('lists the home page and every demo route', () => {
    const xml = buildSitemap('https://example.com', ['atlas', 'pulse']);
    expect(xml).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
    expect(xml).toContain('<loc>https://example.com/</loc>');
    expect(xml).toContain('<loc>https://example.com/work/atlas</loc>');
    expect(xml).toContain('<loc>https://example.com/work/pulse</loc>');
    expect(xml.match(/<loc>/g)).toHaveLength(3);
  });

  it('normalizes a trailing slash on the domain', () => {
    const xml = buildSitemap('https://example.com/', []);
    expect(xml).toContain('<loc>https://example.com/</loc>');
    expect(xml).not.toContain('https://example.com//');
  });
});
