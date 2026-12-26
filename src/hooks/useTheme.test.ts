import { afterEach, describe, expect, it, vi } from 'vitest';
import { applyTheme, getInitialTheme, THEME_STORAGE_KEY } from './useTheme';

function mockMatchMedia(matches: boolean) {
  return vi.spyOn(window, 'matchMedia').mockImplementation(
    (query: string) =>
      ({
        matches,
        media: query,
        onchange: null,
        addListener: () => undefined,
        removeListener: () => undefined,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
        dispatchEvent: () => false,
      }) as MediaQueryList
  );
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('useTheme helpers', () => {
  it('returns a stored light or dark theme', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    expect(getInitialTheme()).toBe('dark');
    window.localStorage.setItem(THEME_STORAGE_KEY, 'light');
    expect(getInitialTheme()).toBe('light');
  });

  it('ignores an invalid stored value and falls back to the media query', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'blue');
    const media = mockMatchMedia(true);
    expect(getInitialTheme()).toBe('dark');
    media.mockRestore();
    mockMatchMedia(false);
    expect(getInitialTheme()).toBe('light');
  });

  it('defaults to light when no preference exists', () => {
    mockMatchMedia(false);
    expect(getInitialTheme()).toBe('light');
  });

  it('applies the theme to the document element', () => {
    applyTheme('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
    applyTheme('light');
    expect(document.documentElement.dataset.theme).toBe('light');
  });
});
