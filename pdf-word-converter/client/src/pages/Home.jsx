import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  HiArrowRight,
  HiOutlineLightningBolt,
  HiOutlineShieldCheck,
  HiOutlineDeviceMobile,
  HiOutlineSparkles,
} from 'react-icons/hi';

function SwapBadge() {
  return (
    <div className="flex items-center justify-center gap-4 sm:gap-6">
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="w-20 h-24 sm:w-24 sm:h-28 rounded-2xl bg-white dark:bg-ink-900 border border-ink-100 dark:border-ink-800 shadow-soft dark:shadow-soft-dark grid place-items-center"
      >
        <span className="text-red-500 font-display font-extrabold text-lg sm:text-xl">PDF</span>
      </motion.div>

      <motion.div
        animate={{ x: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className="flex flex-col items-center text-brand-500"
      >
        <HiArrowRight className="w-6 h-6 sm:w-8 sm:h-8" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="w-20 h-24 sm:w-24 sm:h-28 rounded-2xl bg-white dark:bg-ink-900 border border-ink-100 dark:border-ink-800 shadow-soft dark:shadow-soft-dark grid place-items-center"
      >
        <span className="text-brand-500 font-display font-extrabold text-lg sm:text-xl">DOCX</span>
      </motion.div>
    </div>
  );
}

const features = [
  {
    icon: HiOutlineLightningBolt,
    title: 'Fast conversion',
    desc: 'Files are processed in seconds using an optimized conversion pipeline.',
  },
  {
    icon: HiOutlineShieldCheck,
    title: 'Secure by default',
    desc: 'Filenames are sanitized, file types validated, and uploads never shared.',
  },
  {
    icon: HiOutlineSparkles,
    title: 'Formatting preserved',
    desc: 'Fonts, tables, and images carry over so your document still looks right.',
  },
  {
    icon: HiOutlineDeviceMobile,
    title: 'Works everywhere',
    desc: 'A responsive interface that works just as well on your phone as your desktop.',
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <SwapBadge />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-10 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-ink-900 dark:text-white tracking-tight"
        >
          Convert PDF and Word files,{' '}
          <span className="text-brand-500">without the hassle</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-5 text-lg text-ink-500 dark:text-ink-400 max-w-2xl mx-auto"
        >
          Drop in a file, get a clean, properly formatted result back &mdash; no sign-up,
          no watermarks, and everything is deleted automatically ten minutes later.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            to="/pdf-to-word"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-brand-500 hover:bg-brand-600 text-white font-semibold px-7 py-3.5 shadow-soft transition-colors"
          >
            Convert PDF to Word <HiArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/word-to-pdf"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-ink-200 dark:border-ink-700 text-ink-700 dark:text-ink-100 hover:border-brand-300 font-semibold px-7 py-3.5 transition-colors"
          >
            Convert Word to PDF <HiArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>

      {/* Feature grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-ink-100 dark:border-ink-800 bg-white dark:bg-ink-900 p-6 hover:shadow-soft dark:hover:shadow-soft-dark transition-shadow"
            >
              <span className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-950 text-brand-500 grid place-items-center mb-4">
                <Icon className="w-5 h-5" />
              </span>
              <p className="font-display font-semibold text-ink-800 dark:text-ink-100">{title}</p>
              <p className="text-sm text-ink-500 dark:text-ink-400 mt-1.5">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-center text-ink-900 dark:text-white mb-10">
          How it works
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { step: 'Upload', desc: 'Drag in your PDF or Word file, or browse to select one.' },
            { step: 'Convert', desc: 'We process the file and rebuild it in the target format.' },
            { step: 'Download', desc: 'Grab your converted file — it stays available for 10 minutes.' },
          ].map((item, i) => (
            <div key={item.step} className="text-center">
              <div className="w-10 h-10 rounded-full bg-brand-500 text-white font-display font-bold grid place-items-center mx-auto mb-3">
                {i + 1}
              </div>
              <p className="font-semibold text-ink-800 dark:text-ink-100">{item.step}</p>
              <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
