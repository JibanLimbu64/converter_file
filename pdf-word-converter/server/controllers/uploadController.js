const path = require('path');
const { scheduleDeletion, TTL_MINUTES } = require('../middleware/cleanup');

/**
 * Handles POST /upload
 * Multer has already validated, stored, and renamed the file on disk by the
 * time this handler runs. We just report back the metadata the client needs
 * and schedule the file for automatic deletion.
 */
function handleUpload(req, res, next) {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file was uploaded.' });
    }

    const { filename, originalname, size, mimetype } = req.file;

    // Auto-delete the raw upload after TTL, regardless of whether it gets converted
    scheduleDeletion(path.join(req.file.destination, filename));

    return res.status(200).json({
      success: true,
      message: 'File uploaded successfully.',
      file: {
        storedName: filename,
        originalName: originalname,
        size,
        mimetype,
        expiresInMinutes: TTL_MINUTES,
      },
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { handleUpload };
