import React from 'react';
import { Link } from 'react-router-dom';
import { HiOutlineDocumentText, HiOutlineShieldCheck, HiOutlineClock } from 'react-icons/hi';

export default function Footer() {
  return (
    <footer className="border-t border-ink-100 dark:border-ink-800 mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-10">
          <div className="flex items-start gap-3">
            <HiOutlineShieldCheck className="w-5 h-5 text-brand-500 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-ink-800 dark:text-ink-100">Private by design</p>
              <p className="text-sm text-ink-500 dark:text-ink-400">
                Files are validated, isolated, and never shared.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <HiOutlineClock className="w-5 h-5 text-brand-500 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-ink-800 dark:text-ink-100">Auto-deleted in 10 minutes</p>
              <p className="text-sm text-ink-500 dark:text-ink-400">
                Every upload and converted file is wiped automatically.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <HiOutlineDocumentText className="w-5 h-5 text-brand-500 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-ink-800 dark:text-ink-100">Formatting preserved</p>
              <p className="text-sm text-ink-500 dark:text-ink-400">
                Fonts, tables, and images stay intact on conversion.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-ink-100 dark:border-ink-800">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-brand-500 grid place-items-center text-white">
              <HiOutlineDocumentText className="w-4 h-4" />
            </span>
            <span className="font-display font-semibold text-ink-800 dark:text-ink-100">
              Convert<span className="text-brand-500">ly</span>
            </span>
          </div>
          <div className="flex items-center gap-6 text-sm text-ink-500 dark:text-ink-400">
            <Link to="/about" className="hover:text-brand-600 dark:hover:text-brand-300">
              About
            </Link>
            <Link to="/contact" className="hover:text-brand-600 dark:hover:text-brand-300">
              Contact
            </Link>
            <span>&copy; {new Date().getFullYear()} Convertly</span>
<<<<<<< HEAD
            <span>Made By Jiban Limbu</span>
=======
>>>>>>> 2695ebc397fc2d1a5e8fd3a4ba211553d617420a
          </div>
        </div>
      </div>
    </footer>
  );
}
