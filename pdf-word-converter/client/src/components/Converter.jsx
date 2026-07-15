import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DropZone from './DropZone.jsx';
import FileCard from './FileCard.jsx';
import ConversionHistory from './ConversionHistory.jsx';
import { uploadFile, convertFile, getDownloadUrl, extractErrorMessage } from '../api/client.js';
import { useToast } from '../context/ToastContext.jsx';
import { useHistory } from '../context/HistoryContext.jsx';
import { HiOutlineRefresh } from 'react-icons/hi';

/**
 * direction: 'pdf-to-word' | 'word-to-pdf'
 * accept: react-dropzone accept map
 * acceptLabel: e.g. ".PDF" or ".DOCX"
 * resultLabel: e.g. "Word document" or "PDF file"
 */
export default function Converter({ direction, accept, acceptLabel, resultLabel }) {
  const [file, setFile] = useState(null);
  const [stage, setStage] = useState('idle'); // idle | uploading | converting | done | error
  const [uploadPercent, setUploadPercent] = useState(0);
  const [downloadName, setDownloadName] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const { showToast } = useToast();
  const { addEntry } = useHistory();

  const reset = () => {
    setFile(null);
    setStage('idle');
    setUploadPercent(0);
    setDownloadName(null);
    setErrorMsg(null);
  };

  const handleFileSelected = (selected) => {
    setFile(selected);
    setStage('idle');
    setErrorMsg(null);
    setDownloadName(null);
  };

  const handleDropError = (message) => {
    showToast(message, 'error');
  };

  const handleConvert = async () => {
    if (!file) return;
    setErrorMsg(null);

    try {
      setStage('uploading');
      setUploadPercent(0);
      const uploaded = await uploadFile(file, setUploadPercent);

      setStage('converting');
      const converted = await convertFile(direction, uploaded.storedName);

      setDownloadName(converted.downloadName);
      setStage('done');
      showToast('Your file is ready to download.', 'success');

      addEntry({
        direction,
        originalName: file.name,
        size: file.size,
        downloadName: converted.downloadName,
      });
    } catch (err) {
      const message = extractErrorMessage(err);
      setErrorMsg(message);
      setStage('error');
      showToast(message, 'error');
    }
  };

  const handleDownload = () => {
    if (!downloadName) return;
    window.location.href = getDownloadUrl(downloadName);
  };

  return (
    <div>
      <AnimatePresence mode="wait">
        {!file ? (
          <motion.div
            key="dropzone"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <DropZone
              accept={accept}
              acceptLabel={acceptLabel}
              onFileSelected={handleFileSelected}
              onError={handleDropError}
            />
          </motion.div>
        ) : (
          <motion.div
            key="filecard"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            <FileCard
              file={file}
              stage={stage}
              uploadPercent={uploadPercent}
              onRemove={reset}
              onDownload={handleDownload}
              badgeLabel={stage === 'done' ? resultLabel : null}
            />

            {stage === 'error' && (
              <div className="rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 px-4 py-3 text-sm text-red-700 dark:text-red-300">
                {errorMsg}
              </div>
            )}

            <div className="flex gap-3 flex-wrap">
              {(stage === 'idle' || stage === 'error') && (
                <button
                  onClick={handleConvert}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold px-6 py-3 transition-colors shadow-soft"
                >
                  Convert to {resultLabel}
                </button>
              )}

              {stage === 'done' && (
                <button
                  onClick={reset}
                  className="inline-flex items-center gap-2 rounded-full border border-ink-200 dark:border-ink-700 text-ink-600 dark:text-ink-200 hover:border-brand-300 text-sm font-semibold px-6 py-3 transition-colors"
                >
                  <HiOutlineRefresh className="w-4 h-4" /> Convert another file
                </button>
              )}

              {(stage === 'uploading' || stage === 'converting') && (
                <button
                  disabled
                  className="inline-flex items-center gap-2 rounded-full bg-brand-300 dark:bg-brand-800 text-white text-sm font-semibold px-6 py-3 cursor-not-allowed"
                >
                  <span className="w-4 h-4 border-2 border-white/60 border-t-white rounded-full animate-spin" />
                  {stage === 'uploading' ? 'Uploading…' : 'Converting…'}
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ConversionHistory />
    </div>
  );
}
