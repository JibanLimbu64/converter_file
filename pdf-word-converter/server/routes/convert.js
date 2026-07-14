const express = require('express');
const router = express.Router();
const { convertPdfToWord, convertWordToPdf } = require('../controllers/convertController');

// POST /convert/pdf-to-word - body: { storedName }
router.post('/pdf-to-word', convertPdfToWord);

// POST /convert/word-to-pdf - body: { storedName }
router.post('/word-to-pdf', convertWordToPdf);

module.exports = router;
