import React from 'react';
import { HiSun, HiMoon } from 'react-icons/hi';
import { useTheme } from '../context/ThemeContext.jsx';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      className="relative w-11 h-11 flex items-center justify-center rounded-full border border-ink-100 dark:border-ink-800 bg-white dark:bg-ink-900 text-ink-600 dark:text-ink-200 hover:border-brand-300 dark:hover:border-brand-700 transition-colors"
    >
      {theme === 'dark' ? <HiSun className="w-5 h-5" /> : <HiMoon className="w-5 h-5" />}
    </button>
  );
}
