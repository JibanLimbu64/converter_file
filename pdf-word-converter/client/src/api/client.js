import axios from 'axios';

// In development, Vite's proxy (see vite.config.js) forwards these paths to
// the Express backend on port 5000. In production, set VITE_API_BASE_URL to
// your deployed API origin (e.g. https://api.yourapp.com).
const BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

export const MAX_FILE_SIZE_BYTES = 50 * 1024 * 1024; // 50MB, must match backend

export const ACCEPTED_TYPES = {
  pdf: {
    'application/pdf': ['.pdf'],
  },
  docx: {
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
  },
};

/**
 * Uploads a file to the backend, reporting progress via onProgress(percent).
 * Returns the server's file metadata: { storedName, originalName, size, mimetype }
 */
export async function uploadFile(file, onProgress) {
  const formData = new FormData();
  formData.append('file', file);

  const response = await axios.post(`${BASE_URL}/upload`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (evt) => {
      if (onProgress && evt.total) {
        onProgress(Math.round((evt.loaded * 100) / evt.total));
      }
    },
  });

  return response.data.file;
}

/**
 * Requests conversion of an already-uploaded file.
 * direction: 'pdf-to-word' | 'word-to-pdf'
 * Returns { downloadName, ... }
 */
export async function convertFile(direction, storedName) {
  const response = await axios.post(`${BASE_URL}/convert/${direction}`, { storedName });
  return response.data.file;
}

/** Builds the direct download URL for a converted file. */
export function getDownloadUrl(downloadName) {
  return `${BASE_URL}/download/${encodeURIComponent(downloadName)}`;
}

/** Formats bytes into a human-readable string (e.g. "2.4 MB"). */
export function formatBytes(bytes) {
  if (bytes === 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / Math.pow(1024, i)).toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
}

/** Extracts a friendly error message from an Axios error, with sensible fallbacks. */
export function extractErrorMessage(err) {
  if (err?.response?.data?.message) return err.response.data.message;
  if (err?.code === 'ECONNABORTED') return 'The request timed out. Please try again.';
  if (err?.message === 'Network Error') {
    return 'Could not reach the server. Please check your connection and try again.';
  }
  return 'Something went wrong. Please try again.';
}
