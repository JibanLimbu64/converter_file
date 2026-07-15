require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs-extra');

const uploadRoutes = require('./routes/upload');
const convertRoutes = require('./routes/convert');
const downloadRoutes = require('./routes/download');
const errorHandler = require('./middleware/errorHandler');
const { startCleanupJob } = require('./middleware/cleanup');

const app = express();
const PORT = process.env.PORT || 5000;

const UPLOAD_DIR = path.join(__dirname, process.env.UPLOAD_DIR || 'uploads');
const CONVERTED_DIR = path.join(__dirname, process.env.CONVERTED_DIR || 'converted');

// Ensure storage folders exist before the app starts accepting requests
fs.ensureDirSync(UPLOAD_DIR);
fs.ensureDirSync(CONVERTED_DIR);

// --- Core middleware ---
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || '*',
    methods: ['GET', 'POST'],
  })
);
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

// Basic request logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.originalUrl}`);
  next();
});

// --- Health check ---
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'Server is running.', timestamp: Date.now() });
});

// --- Routes ---
app.use('/upload', uploadRoutes);
app.use('/convert', convertRoutes);
app.use('/download', downloadRoutes);

// --- 404 handler for unknown routes ---
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found.' });
});

// --- Centralized error handler (must be last) ---
app.use(errorHandler);

// Start background cleanup job (deletes stale files every 5 minutes)
startCleanupJob(UPLOAD_DIR, CONVERTED_DIR);

app.listen(PORT, () => {
  console.log(`🚀 PDF & Word Converter API running on http://localhost:${PORT}`);
});
