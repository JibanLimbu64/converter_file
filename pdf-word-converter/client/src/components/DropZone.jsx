import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import { HiOutlineCloudUpload } from 'react-icons/hi';
import { MAX_FILE_SIZE_BYTES, formatBytes } from '../api/client.js';

/**
 * A themed drag-and-drop zone. Accepts a single file matching `accept` and
 * reports validation errors (wrong type / too large) via onError.
 *
 * accept: react-dropzone accept object, e.g. { 'application/pdf': ['.pdf'] }
 * acceptLabel: human-readable label shown in the UI, e.g. ".PDF"
 */
export default function DropZone({ accept, acceptLabel, onFileSelected, onError }) {
  const [isDragActive, setIsDragActive] = useState(false);

  const onDrop = useCallback(
    (acceptedFiles, rejectedFiles) => {
      if (rejectedFiles?.length) {
        const rejection = rejectedFiles[0];
        const code = rejection.errors?.[0]?.code;
        if (code === 'file-too-large') {
          onError?.(`File is too large. Maximum allowed size is ${formatBytes(MAX_FILE_SIZE_BYTES)}.`);
        } else if (code === 'file-invalid-type') {
          onError?.(`Invalid file type. Only ${acceptLabel} files are supported here.`);
        } else {
          onError?.('This file could not be accepted. Please try another file.');
        }
        return;
      }
      if (acceptedFiles?.length) {
        onFileSelected(acceptedFiles[0]);
      }
    },
    [onError, onFileSelected, acceptLabel]
  );

  const { getRootProps, getInputProps, isDragActive: dzDragActive } = useDropzone({
    onDrop,
    accept,
    maxSize: MAX_FILE_SIZE_BYTES,
    multiple: false,
    onDragEnter: () => setIsDragActive(true),
    onDragLeave: () => setIsDragActive(false),
    onDropAccepted: () => setIsDragActive(false),
    onDropRejected: () => setIsDragActive(false),
  });

  const active = isDragActive || dzDragActive;

  return (
    <div
      {...getRootProps()}
      className={`relative cursor-pointer rounded-2xl border-2 border-dashed px-6 py-14 sm:py-16 text-center transition-all duration-200 ${
        active
          ? 'border-brand-500 bg-brand-50 dark:bg-brand-950/40 scale-[1.01]'
          : 'border-ink-200 dark:border-ink-800 bg-ink-50/50 dark:bg-ink-900/40 hover:border-brand-300 dark:hover:border-brand-700'
      }`}
    >
      <input {...getInputProps()} aria-label={`Upload ${acceptLabel} file`} />

      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          {active && (
            <motion.span
              className="absolute inset-0 rounded-full bg-brand-400/40"
              animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeOut' }}
            />
          )}
          <span className="relative w-16 h-16 rounded-full bg-brand-500 grid place-items-center text-white shadow-soft">
            <HiOutlineCloudUpload className="w-8 h-8" />
          </span>
        </div>

        <div>
          <p className="font-display font-semibold text-ink-800 dark:text-ink-100">
            {active ? 'Drop your file here' : 'Drag & drop your file here'}
          </p>
          <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">
            or click to browse &mdash; {acceptLabel} up to {formatBytes(MAX_FILE_SIZE_BYTES)}
          </p>
        </div>

        <span className="inline-flex items-center gap-2 rounded-full bg-brand-500 hover:bg-brand-600 text-white text-sm font-medium px-5 py-2.5 transition-colors shadow-soft">
          Browse Files
        </span>
      </div>
    </div>
  );
}
