import React from 'react';
import { motion } from 'framer-motion';

/**
 * Progress bar with two modes:
 * - determinate: pass a numeric `percent` (0-100), e.g. real upload progress
 * - indeterminate: omit `percent` (or pass null) for a shimmering "working" animation,
 *   used while the server is converting the file (no measurable progress available)
 */
export default function ProgressBar({ percent = null, label }) {
  const isIndeterminate = percent === null || percent === undefined;

  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between text-xs font-medium text-ink-500 dark:text-ink-400 mb-1.5">
          <span>{label}</span>
          {!isIndeterminate && <span>{percent}%</span>}
        </div>
      )}
      <div className="w-full h-2.5 rounded-full bg-ink-100 dark:bg-ink-800 overflow-hidden">
        {isIndeterminate ? (
          <div className="h-full w-full shimmer-bar animate-shimmer rounded-full" />
        ) : (
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-brand-400 to-brand-600"
            initial={{ width: 0 }}
            animate={{ width: `${percent}%` }}
            transition={{ ease: 'easeOut', duration: 0.3 }}
          />
        )}
      </div>
    </div>
  );
}
