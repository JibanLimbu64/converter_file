const express = require('express');
const router = express.Router();
const { upload } = require('../middleware/upload');
const { handleUpload } = require('../controllers/uploadController');

// POST /upload - accepts a single file under the "file" field
router.post('/', upload.single('file'), handleUpload);

module.exports = router;
