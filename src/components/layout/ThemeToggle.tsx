'use client';
import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { UI } from '@/data';
import { getTheme, setTheme, type Theme } from '@/lib/theme';

export default function ThemeToggle() {
  const [theme, setLocal] = useState<Theme | null>(null);

  useEffect(() => setLocal(getTheme()), []);

  const toggle = () => {
    const next: Theme = getTheme() === 'dark' ? 'light' : 'dark';
    setTheme(next);
    setLocal(next);
  };

  const isDark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? UI.a11y.themeToLight : UI.a11y.themeToDark}
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-fg hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
    >
      {/* Both icons rendered; visibility via data-theme to avoid hydration mismatch */}
      <Sun aria-hidden size={16} className="hidden dark:block" />
      <Moon aria-hidden size={16} className="block dark:hidden" />
    </button>
  );
}
