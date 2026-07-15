import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { HiMenu, HiX, HiOutlineDocumentText } from 'react-icons/hi';
import { AnimatePresence, motion } from 'framer-motion';
import ThemeToggle from './ThemeToggle.jsx';

const links = [
  { to: '/', label: 'Home' },
  { to: '/pdf-to-word', label: 'PDF to Word' },
  { to: '/word-to-pdf', label: 'Word to PDF' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClasses = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'text-brand-600 dark:text-brand-300 bg-brand-50 dark:bg-brand-950'
        : 'text-ink-600 dark:text-ink-300 hover:text-brand-600 dark:hover:text-brand-300'
    }`;

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-white/80 dark:bg-ink-950/80 border-b border-ink-100 dark:border-ink-800">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2 group" onClick={() => setOpen(false)}>
          <span className="w-9 h-9 rounded-xl bg-brand-500 grid place-items-center text-white shadow-soft group-hover:bg-brand-600 transition-colors">
            <HiOutlineDocumentText className="w-5 h-5" />
          </span>
          <span className="font-display font-bold text-lg text-ink-900 dark:text-white tracking-tight">
            Convert<span className="text-brand-500">ly</span>
          </span>
        </NavLink>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClasses} end={link.to === '/'}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
        </div>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="w-11 h-11 flex items-center justify-center rounded-full border border-ink-100 dark:border-ink-800 text-ink-600 dark:text-ink-200"
          >
            {open ? <HiX className="w-5 h-5" /> : <HiMenu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-b border-ink-100 dark:border-ink-800 bg-white dark:bg-ink-950"
          >
            <div className="px-4 py-3 flex flex-col gap-1">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={linkClasses}
                  end={link.to === '/'}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
