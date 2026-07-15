const multer = require('multer');
const path = require('path');
const fs = require('fs-extra');
const { v4: uuidv4 } = require('uuid');
const sanitize = require('sanitize-filename');

const UPLOAD_DIR = path.join(__dirname, '..', process.env.UPLOAD_DIR || 'uploads');
const MAX_FILE_SIZE = parseInt(process.env.MAX_FILE_SIZE, 10) || 50 * 1024 * 1024; // 50MB

// Ensure upload directory exists
fs.ensureDirSync(UPLOAD_DIR);

// Allowed mime types + extensions (double check for security - never trust extension alone)
const ALLOWED_TYPES = {
  '.pdf': ['application/pdf'],
  '.docx': [
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/zip', // some browsers report docx as zip/octet-stream
    'application/octet-stream',
  ],
};

// Storage engine: write to disk with a randomized, collision-proof filename
// while preserving a sanitized version of the original name for display purposes.
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOAD_DIR);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const safeBase = sanitize(path.basename(file.originalname, ext)).slice(0, 80) || 'file';
    const uniqueName = `${uuidv4()}-${safeBase}${ext}`;
    cb(null, uniqueName);
  },
});

// File filter: validate extension AND mime type together
function fileFilter(req, file, cb) {
  const ext = path.extname(file.originalname).toLowerCase();

  if (!ALLOWED_TYPES[ext]) {
    return cb(new Error('INVALID_FILE_TYPE'), false);
  }

  if (!ALLOWED_TYPES[ext].includes(file.mimetype)) {
    // Mime type mismatch - still allow docx/pdf whose browsers sometimes mislabel,
    // but reject anything clearly not matching a known safe mime for that extension.
    return cb(new Error('INVALID_FILE_TYPE'), false);
  }

  cb(null, true);
}

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_FILE_SIZE,
    files: 1,
  },
});

module.exports = { upload, UPLOAD_DIR, MAX_FILE_SIZE, ALLOWED_TYPES };
