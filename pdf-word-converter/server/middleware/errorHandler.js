const multer = require('multer');

/**
 * Centralized error handler.
 * Converts known error types into clean, user-friendly JSON responses
 * and makes sure internal error details never leak to the client.
 */
function errorHandler(err, req, res, next) {
  console.error('[ERROR]', err.message);

  // Multer-specific errors (file too large, too many files, etc.)
  if (err instanceof multer.MulterError) {
    let message = 'File upload error.';
    if (err.code === 'LIMIT_FILE_SIZE') {
      message = 'File is too large. Maximum allowed size is 50MB.';
    } else if (err.code === 'LIMIT_UNEXPECTED_FILE') {
      message = 'Unexpected file field.';
    }
    return res.status(400).json({ success: false, message });
  }

  if (err.message === 'INVALID_FILE_TYPE') {
    return res.status(400).json({
      success: false,
      message: 'Invalid file type. Only .pdf and .docx files are allowed.',
    });
  }

  if (err.message === 'FILE_NOT_FOUND') {
    return res.status(404).json({ success: false, message: 'File not found or has expired.' });
  }

  if (err.message === 'CONVERSION_FAILED') {
    return res.status(500).json({
      success: false,
      message: 'File conversion failed. Please ensure the file is not corrupted and try again.',
    });
  }

  // Fallback: generic 500, never leak stack traces to the client
  return res.status(err.status || 500).json({
    success: false,
    message: err.publicMessage || 'Something went wrong on the server. Please try again.',
  });
}

module.exports = errorHandler;
