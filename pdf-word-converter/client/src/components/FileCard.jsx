import React from 'react';
import { HiOutlineDocument, HiX, HiOutlineDownload, HiCheckCircle } from 'react-icons/hi';
import { formatBytes } from '../api/client.js';
import ProgressBar from './ProgressBar.jsx';

/**
 * stage: 'idle' | 'uploading' | 'converting' | 'done' | 'error'
 */
export default function FileCard({ file, stage, uploadPercent, onRemove, onDownload, badgeLabel }) {
  return (
    <div className="rounded-2xl border border-ink-100 dark:border-ink-800 bg-white dark:bg-ink-900 p-5 shadow-soft dark:shadow-soft-dark">
      <div className="flex items-start gap-4">
        <span className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-950 text-brand-500 grid place-items-center flex-shrink-0">
          <HiOutlineDocument className="w-6 h-6" />
        </span>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="font-medium text-ink-800 dark:text-ink-100 truncate">{file.name}</p>
              <p className="text-xs text-ink-400 dark:text-ink-500 mt-0.5">
                {formatBytes(file.size)} {badgeLabel && `• ${badgeLabel}`}
              </p>
            </div>

            {stage !== 'converting' && (
              <button
                onClick={onRemove}
                aria-label="Remove file"
                className="text-ink-400 hover:text-red-500 flex-shrink-0"
              >
                <HiX className="w-5 h-5" />
              </button>
            )}
          </div>

          <div className="mt-3">
            {stage === 'uploading' && <ProgressBar percent={uploadPercent} label="Uploading" />}
            {stage === 'converting' && <ProgressBar percent={null} label="Converting" />}
            {stage === 'done' && (
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <span className="inline-flex items-center gap-1.5 text-sm text-emerald-600 dark:text-emerald-400 font-medium">
                  <HiCheckCircle className="w-5 h-5" /> Conversion complete
                </span>
                <button
                  onClick={onDownload}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-500 hover:bg-brand-600 text-white text-sm font-medium px-4 py-2 transition-colors shadow-soft"
                >
                  <HiOutlineDownload className="w-4 h-4" /> Download
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
