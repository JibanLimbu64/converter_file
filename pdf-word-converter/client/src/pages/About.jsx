import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineShieldCheck, HiOutlineClock, HiOutlineCode } from 'react-icons/hi';

export default function About() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-ink-900 dark:text-white mb-4">
          About Convertly
        </h1>
        <p className="text-ink-500 dark:text-ink-400 leading-relaxed mb-8">
          Convertly is a small, focused tool that does one thing well: turning PDF files into
          editable Word documents, and Word documents into clean PDFs. No accounts, no
          watermarks, and no file sitting on a server longer than it needs to.
        </p>

        <div className="space-y-6">
          <div className="flex gap-4">
            <span className="w-11 h-11 rounded-xl bg-brand-50 dark:bg-brand-950 text-brand-500 grid place-items-center flex-shrink-0">
              <HiOutlineShieldCheck className="w-5 h-5" />
            </span>
            <div>
              <p className="font-semibold text-ink-800 dark:text-ink-100">Built with security in mind</p>
              <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">
                Every upload is validated by file type and size, filenames are sanitized before
                they touch the filesystem, and downloads are served from an isolated storage
                path that can't be escaped by a crafted request.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <span className="w-11 h-11 rounded-xl bg-brand-50 dark:bg-brand-950 text-brand-500 grid place-items-center flex-shrink-0">
              <HiOutlineClock className="w-5 h-5" />
            </span>
            <div>
              <p className="font-semibold text-ink-800 dark:text-ink-100">Nothing sticks around</p>
              <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">
                Uploaded and converted files are automatically deleted ten minutes after
                creation, whether or not you've downloaded them.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <span className="w-11 h-11 rounded-xl bg-brand-50 dark:bg-brand-950 text-brand-500 grid place-items-center flex-shrink-0">
              <HiOutlineCode className="w-5 h-5" />
            </span>
            <div>
              <p className="font-semibold text-ink-800 dark:text-ink-100">Open, simple stack</p>
              <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">
                The frontend is React and Tailwind CSS; the backend is Node.js and Express,
                using LibreOffice for high-fidelity Word-to-PDF rendering.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
