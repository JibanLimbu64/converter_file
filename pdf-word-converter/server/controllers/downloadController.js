const path = require('path');
const fs = require('fs-extra');
const sanitize = require('sanitize-filename');

const CONVERTED_DIR = path.join(__dirname, '..', process.env.CONVERTED_DIR || 'converted');

/**
 * GET /download/:filename
 * Streams a converted file back to the client. The filename is sanitized and
 * resolved strictly within CONVERTED_DIR to prevent path traversal attacks.
 */
async function handleDownload(req, res, next) {
  try {
    const requested = sanitize(req.params.filename);
    if (!requested) {
      return res.status(400).json({ success: false, message: 'Invalid filename.' });
    }

    const filePath = path.join(CONVERTED_DIR, requested);

    // Extra safety: ensure resolved path is still inside CONVERTED_DIR
    if (!filePath.startsWith(CONVERTED_DIR)) {
      return res.status(400).json({ success: false, message: 'Invalid file path.' });
    }

    if (!(await fs.pathExists(filePath))) {
      return next(new Error('FILE_NOT_FOUND'));
    }

    const ext = path.extname(filePath).toLowerCase();
    const friendlyName = ext === '.pdf' ? 'converted.pdf' : 'converted.docx';

    return res.download(filePath, friendlyName, (err) => {
      if (err && !res.headersSent) {
        next(err);
      }
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { handleDownload };
