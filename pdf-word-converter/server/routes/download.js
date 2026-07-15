const express = require('express');
const router = express.Router();
const { handleDownload } = require('../controllers/downloadController');

// GET /download/:filename
router.get('/:filename', handleDownload);

module.exports = router;
