import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const css = readFileSync(resolve(process.cwd(), 'src/styles/tokens.css'), 'utf8');

function themeBlock(selector: string): string {
  const start = css.indexOf(selector);
  if (start === -1) return '';
  const next = css.indexOf('\n}', start);
  return css.slice(start, next);
}

function token(block: string, name: string): string {
  const match = block.match(new RegExp(`${name}:\\s*(#[0-9A-Fa-f]{6})`));
  if (!match) throw new Error(`Missing token ${name}`);
  return match[1];
}

function luminance(hex: string): number {
  const channels = [1, 3, 5].map((offset) => {
    const value = parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrast(foreground: string, background: string): number {
  const a = luminance(foreground);
  const b = luminance(background);
  const lighter = Math.max(a, b);
  const darker = Math.min(a, b);
  return (lighter + 0.05) / (darker + 0.05);
}

const light = themeBlock(':root');
const dark = themeBlock('[data-theme="dark"]');

describe('design tokens', () => {
  it('defines light and dark theme tokens', () => {
    expect(css).toContain('[data-theme="dark"]');
    for (const hex of ['#F5F5F7', '#1D1D1F', '#0071E3', '#000000', '#1D1D1F']) {
      expect(css).toContain(hex);
    }
    expect(light).toContain('--color-bg: #F5F5F7');
    expect(dark).toContain('--color-bg: #000000');
    expect(css).toContain('--max-width: 1120px');
    expect(css).toContain('--header-h:');
    expect(css).toContain('--focus-ring:');
    expect(css).toContain('--glass-bg:');
    expect(css).toContain('--radius-pill:');
  });

  it('meets AA contrast for text and accent pairings in both themes', () => {
    for (const block of [light, dark]) {
      const bg = token(block, '--color-bg');
      const band = token(block, '--color-band');
      const surface = token(block, '--color-surface');
      const tile = token(block, '--color-tile');
      const text = token(block, '--color-text');
      const muted = token(block, '--color-muted');
      const accent = token(block, '--color-accent');
      const onAccent = token(block, '--color-on-accent');
      const accentText = token(block, '--color-accent-text');

      for (const ground of [bg, band, surface, tile]) {
        expect(contrast(text, ground)).toBeGreaterThanOrEqual(4.5);
        expect(contrast(muted, ground)).toBeGreaterThanOrEqual(4.5);
        expect(contrast(accentText, ground)).toBeGreaterThanOrEqual(4.5);
      }
      expect(contrast(onAccent, accent)).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('keeps the hero status ring in step with the theme success colour', () => {
    expect(light).toMatch(/--color-success-ring:\s*rgba\(36, 138, 61, 0\.2\)/);
    expect(dark).toMatch(/--color-success-ring:\s*rgba\(48, 209, 88, 0\.2\)/);
  });

  it('keeps the ink panel readable in both themes', () => {
    const ink = token(light, '--color-ink');
    // The ink panel keeps the same values in both themes, so dark does not override it.
    expect(dark).not.toContain('--color-ink');
    expect(contrast(token(light, '--color-ink-text'), ink)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(token(light, '--color-ink-muted'), ink)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(token(light, '--color-ink-accent'), ink)).toBeGreaterThanOrEqual(4.5);
  });

  it('keeps landing CSS on design tokens for status and accent details', () => {
    const site = readFileSync(resolve(process.cwd(), 'src/styles/site.css'), 'utf8');
    expect(site).not.toMatch(/#64B0FF/i);
    expect(site).toContain('box-shadow: 0 0 0 3px var(--color-success-ring);');
  });

  it('paints the gradient headline inside a padded, layout-neutral box', () => {
    const site = readFileSync(resolve(process.cwd(), 'src/styles/site.css'), 'utf8');
    const start = site.indexOf('.hero__title-accent {');
    expect(start).toBeGreaterThan(-1);
    const rule = site.slice(start, site.indexOf('}', start));
    const bleed = rule.match(/--hero-title-bleed:\s*([\d.]+)em;/);
    expect(bleed).not.toBeNull();
    expect(Number(bleed?.[1])).toBeGreaterThanOrEqual(0.1);
    expect(rule).toContain('padding-block: var(--hero-title-bleed);');
    expect(rule).toContain('margin-block: calc(-1 * var(--hero-title-bleed));');
    expect(rule).toContain('-webkit-background-clip: text;');
    expect(rule).toContain('background-clip: text;');
  });
});
