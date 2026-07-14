import React from 'react';
import { motion } from 'framer-motion';
import Converter from '../components/Converter.jsx';
import { ACCEPTED_TYPES } from '../api/client.js';

export default function PdfToWord() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-center mb-10"
      >
        <span className="inline-block text-xs font-semibold tracking-wide uppercase text-brand-500 bg-brand-50 dark:bg-brand-950 rounded-full px-3 py-1 mb-4">
          PDF → Word
        </span>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-ink-900 dark:text-white">
          PDF to Word Converter
        </h1>
        <p className="mt-3 text-ink-500 dark:text-ink-400">
          Turn a PDF into an editable .docx file while keeping paragraphs and headings intact.
        </p>
      </motion.div>

      <Converter
        direction="pdf-to-word"
        accept={ACCEPTED_TYPES.pdf}
        acceptLabel=".PDF"
        resultLabel="Word document"
      />
    </div>
  );
}
