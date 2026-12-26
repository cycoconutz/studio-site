import { useCallback, useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'studio-theme';
export const THEME_EASE_MS = 450;

function prefersDark(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function getInitialTheme(): Theme {
  if (typeof window !== 'undefined') {
    try {
      const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (stored === 'light' || stored === 'dark') {
        return stored;
      }
    } catch {
      // Storage can be unavailable in privacy modes. Fall back to the media query.
    }
  }
  return prefersDark() ? 'dark' : 'light';
}

export function applyTheme(theme: Theme): void {
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.theme = theme;
  }
}

let easeTimer: ReturnType<typeof setTimeout> | undefined;

/** Ease the brightness change between themes; skipped when motion is reduced. */
function beginThemeEase(): void {
  if (typeof document === 'undefined' || prefersReducedMotion()) return;
  const root = document.documentElement;
  root.dataset.themeChanging = 'true';
  if (easeTimer) clearTimeout(easeTimer);
  easeTimer = setTimeout(() => {
    delete root.dataset.themeChanging;
    easeTimer = undefined;
  }, THEME_EASE_MS);
}

export function useTheme(): { theme: Theme; toggleTheme: () => void } {
  const [theme, setTheme] = useState<Theme>(() => getInitialTheme());

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next: Theme = current === 'dark' ? 'light' : 'dark';
      beginThemeEase();
      applyTheme(next);
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage access errors; the in-memory theme still updates.
      }
      return next;
    });
  }, []);

  return { theme, toggleTheme };
}
