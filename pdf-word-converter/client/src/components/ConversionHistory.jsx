import React from 'react';
import { HiOutlineClock, HiOutlineDownload, HiOutlineTrash } from 'react-icons/hi';
import { useHistory } from '../context/HistoryContext.jsx';
import { getDownloadUrl, formatBytes } from '../api/client.js';

export default function ConversionHistory() {
  const { history, clearHistory } = useHistory();

  if (history.length === 0) return null;

  return (
    <div className="mt-10">
      <div className="flex items-center justify-between mb-3">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-ink-700 dark:text-ink-200">
          <HiOutlineClock className="w-4 h-4 text-brand-500" />
          Conversion history <span className="text-ink-400 font-normal">(this session)</span>
        </h3>
        <button
          onClick={clearHistory}
          className="inline-flex items-center gap-1 text-xs text-ink-400 hover:text-red-500"
        >
          <HiOutlineTrash className="w-3.5 h-3.5" /> Clear
        </button>
      </div>

      <div className="rounded-2xl border border-ink-100 dark:border-ink-800 divide-y divide-ink-100 dark:divide-ink-800 overflow-hidden bg-white dark:bg-ink-900">
        {history.map((item) => (
          <div key={item.id} className="flex items-center justify-between gap-4 px-4 py-3">
            <div className="min-w-0">
              <p className="text-sm font-medium text-ink-800 dark:text-ink-100 truncate">
                {item.originalName}
              </p>
              <p className="text-xs text-ink-400">
                {item.direction === 'pdf-to-word' ? 'PDF → Word' : 'Word → PDF'} &middot;{' '}
                {formatBytes(item.size)} &middot;{' '}
                {item.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
            <a
              href={getDownloadUrl(item.downloadName)}
              className="inline-flex items-center gap-1.5 text-brand-500 hover:text-brand-600 text-sm font-medium flex-shrink-0"
            >
              <HiOutlineDownload className="w-4 h-4" /> Download
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
