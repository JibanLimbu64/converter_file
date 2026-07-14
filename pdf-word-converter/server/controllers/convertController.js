const fs = require('fs-extra');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const pdfParse = require('pdf-parse');
const libre = require('libreoffice-convert');
const { Document, Packer, Paragraph, TextRun, HeadingLevel } = require('docx');
const { scheduleDeletion, TTL_MINUTES } = require('../middleware/cleanup');

/**
 * Wraps libre.convert (callback-based) in a Promise. We avoid util.promisify
 * here because libre.convert's callback signature can trigger a misleading
 * Node deprecation warning; a manual wrapper keeps behavior explicit.
 */
function convertToPdf(buffer, ext, filter) {
  return new Promise((resolve, reject) => {
    libre.convert(buffer, ext, filter, (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
}

const UPLOAD_DIR = path.join(__dirname, '..', process.env.UPLOAD_DIR || 'uploads');
const CONVERTED_DIR = path.join(__dirname, '..', process.env.CONVERTED_DIR || 'converted');

fs.ensureDirSync(CONVERTED_DIR);

/**
 * Very lightweight heuristic to preserve *some* structure when turning raw
 * extracted PDF text back into a docx: blank lines become paragraph breaks,
 * short ALL-CAPS or Title-Case lines are promoted to headings, and everything
 * else becomes a normal paragraph. Full pixel-perfect layout reconstruction
 * from PDF text extraction isn't possible without a rendering engine, but this
 * keeps the resulting Word document readable and well-formatted.
 */
function buildDocxParagraphsFromText(rawText) {
  const lines = rawText.replace(/\r\n/g, '\n').split('\n');
  const paragraphs = [];
  let buffer = [];

  const flushBuffer = () => {
    if (buffer.length === 0) return;
    const text = buffer.join(' ').trim();
    buffer = [];
    if (!text) return;
    paragraphs.push(
      new Paragraph({
        children: [new TextRun({ text, size: 24 })], // 12pt
        spacing: { after: 200 },
      })
    );
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (line === '') {
      flushBuffer();
      continue;
    }

    const looksLikeHeading =
      line.length < 80 &&
      (line === line.toUpperCase() || /^[A-Z][A-Za-z0-9\s,'-]{2,79}$/.test(line)) &&
      !/[.!?]$/.test(line);

    if (looksLikeHeading && buffer.length === 0) {
      paragraphs.push(
        new Paragraph({
          text: line,
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 240, after: 120 },
        })
      );
    } else {
      buffer.push(line);
    }
  }
  flushBuffer();

  if (paragraphs.length === 0) {
    paragraphs.push(new Paragraph({ children: [new TextRun('')] }));
  }

  return paragraphs;
}

/**
 * POST /convert/pdf-to-word
 * Extracts text from an uploaded PDF and rebuilds it as a formatted .docx.
 */
async function convertPdfToWord(req, res, next) {
  const { storedName } = req.body;

  try {
    if (!storedName) {
      return res.status(400).json({ success: false, message: 'storedName is required.' });
    }

    const sourcePath = path.join(UPLOAD_DIR, storedName);

    if (!(await fs.pathExists(sourcePath))) {
      const err = new Error('FILE_NOT_FOUND');
      return next(err);
    }
    if (path.extname(sourcePath).toLowerCase() !== '.pdf') {
      return res.status(400).json({ success: false, message: 'Uploaded file is not a PDF.' });
    }

    const dataBuffer = await fs.readFile(sourcePath);
    const pdfData = await pdfParse(dataBuffer);

    const paragraphs = buildDocxParagraphsFromText(pdfData.text || '');

    const doc = new Document({
      sections: [{ properties: {}, children: paragraphs }],
    });

    const buffer = await Packer.toBuffer(doc);

    const outputName = `${uuidv4()}-converted.docx`;
    const outputPath = path.join(CONVERTED_DIR, outputName);
    await fs.writeFile(outputPath, buffer);

    scheduleDeletion(outputPath);

    return res.status(200).json({
      success: true,
      message: 'PDF converted to Word successfully.',
      file: {
        downloadName: outputName,
        originalPages: pdfData.numpages,
        expiresInMinutes: TTL_MINUTES,
      },
    });
  } catch (err) {
    console.error('[CONVERT PDF->WORD]', err);
    next(new Error('CONVERSION_FAILED'));
  }
}

/**
 * POST /convert/word-to-pdf
 * Uses LibreOffice (headless, via libreoffice-convert) to render the .docx
 * to PDF, which preserves fonts, images, tables, and layout far better than
 * a manual re-implementation could.
 */
async function convertWordToPdf(req, res, next) {
  const { storedName } = req.body;

  try {
    if (!storedName) {
      return res.status(400).json({ success: false, message: 'storedName is required.' });
    }

    const sourcePath = path.join(UPLOAD_DIR, storedName);

    if (!(await fs.pathExists(sourcePath))) {
      const err = new Error('FILE_NOT_FOUND');
      return next(err);
    }
    if (path.extname(sourcePath).toLowerCase() !== '.docx') {
      return res.status(400).json({ success: false, message: 'Uploaded file is not a .docx file.' });
    }

    const docxBuffer = await fs.readFile(sourcePath);

    // Requires LibreOffice to be installed on the host machine (see README).
    const pdfBuffer = await convertToPdf(docxBuffer, '.pdf', undefined);

    const outputName = `${uuidv4()}-converted.pdf`;
    const outputPath = path.join(CONVERTED_DIR, outputName);
    await fs.writeFile(outputPath, pdfBuffer);

    scheduleDeletion(outputPath);

    return res.status(200).json({
      success: true,
      message: 'Word document converted to PDF successfully.',
      file: {
        downloadName: outputName,
        expiresInMinutes: TTL_MINUTES,
      },
    });
  } catch (err) {
    console.error('[CONVERT WORD->PDF]', err);
    next(new Error('CONVERSION_FAILED'));
  }
}

module.exports = { convertPdfToWord, convertWordToPdf };
