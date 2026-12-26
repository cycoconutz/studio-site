import { useTheme } from '../hooks/useTheme';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const label = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    >
      <svg viewBox="0 0 20 20" width="19" height="19" aria-hidden="true" focusable="false">
        {theme === 'dark' ? (
          <>
            <circle cx="10" cy="10" r="4" fill="currentColor" />
            <path
              d="M10 1.75v2.1M10 16.15v2.1M1.75 10h2.1M16.15 10h2.1M4.17 4.17l1.48 1.48M14.35 14.35l1.48 1.48M15.83 4.17l-1.48 1.48M5.65 14.35l-1.48 1.48"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </>
        ) : (
          <path
            d="M16.4 12.3A7.2 7.2 0 0 1 7.7 3.6a7.2 7.2 0 1 0 8.7 8.7Z"
            fill="currentColor"
          />
        )}
      </svg>
    </button>
  );
}
