# PDF & Word Converter

A full-stack web app for converting **PDF → Word (.docx)** and **Word (.docx) → PDF**, built with
React + Tailwind CSS on the frontend and Node.js + Express on the backend.

- Drag-and-drop upload with progress bar
- File type & size validation (.pdf / .docx, max 50MB)
- Automatic deletion of uploaded and converted files after 10 minutes
- Light/dark mode
- Session-only conversion history
- Fully responsive (desktop, tablet, mobile)

---

## 1. Prerequisites

<<<<<<< HEAD
| Requirement                                       | Why                                              |
| ------------------------------------------------- | ------------------------------------------------ |
| [Node.js](https://nodejs.org/) 18+ and npm        | Runs both client and server                      |
=======
| Requirement | Why |
|---|---|
| [Node.js](https://nodejs.org/) 18+ and npm | Runs both client and server |
>>>>>>> 2695ebc397fc2d1a5e8fd3a4ba211553d617420a
| **LibreOffice** (`soffice` binary on your `PATH`) | Required for high-fidelity Word → PDF conversion |

### Installing LibreOffice

- **macOS:** `brew install --cask libreoffice`
- **Ubuntu/Debian:** `sudo apt-get install libreoffice`
- **Windows:** download the installer from [libreoffice.org](https://www.libreoffice.org/download/download/) and ensure the install directory is on your `PATH`

Without LibreOffice installed, `/convert/word-to-pdf` will fail — everything else works without it.

---

## 2. Project structure

```
pdf-word-converter/
│
├── client/                 # React + Tailwind frontend (Vite)
│   ├── src/
│   │   ├── api/            # Axios API client
│   │   ├── components/     # Navbar, DropZone, ProgressBar, FileCard, etc.
│   │   ├── context/        # Theme, Toast, and session History providers
│   │   ├── pages/          # Home, PdfToWord, WordToPdf, About, Contact
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── tailwind.config.js
│   └── package.json
│
├── server/                 # Node.js + Express backend
│   ├── routes/              # /upload, /convert, /download
│   ├── controllers/         # Business logic for each route
│   ├── middleware/          # Multer config, error handler, cleanup job
│   ├── uploads/              # Temporary raw uploads (auto-cleared)
│   ├── converted/            # Temporary converted output (auto-cleared)
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## 3. Setup & installation

### Backend

```bash
cd server
cp .env.example .env      # adjust values if needed
npm install
npm run dev                # starts on http://localhost:5000 (nodemon)
# or: npm start
```

### Frontend

In a separate terminal:

```bash
cd client
npm install
npm run dev                # starts on http://localhost:5173
```

Open **http://localhost:5173** — the Vite dev server proxies `/upload`, `/convert`, and
`/download` requests to the backend on port 5000 (see `client/vite.config.js`).

### Production build

```bash
cd client
npm run build               # outputs static files to client/dist
```

Serve `client/dist` with any static host (Nginx, Vercel, Netlify, etc.), and point
`VITE_API_BASE_URL` (set at build time, e.g. in a `.env.production` file) at your deployed
backend's URL, since the dev proxy won't exist in production:

```
VITE_API_BASE_URL=https://api.yourdomain.com
```

---

## 4. Environment variables (server/.env)

<<<<<<< HEAD
| Variable           | Default                 | Description                                         |
| ------------------ | ----------------------- | --------------------------------------------------- |
| `PORT`             | `5000`                  | Port the Express server listens on                  |
| `CLIENT_ORIGIN`    | `http://localhost:5173` | Allowed CORS origin                                 |
| `MAX_FILE_SIZE`    | `52428800` (50MB)       | Max upload size in bytes                            |
| `FILE_TTL_MINUTES` | `10`                    | Minutes before uploaded/converted files are deleted |
| `UPLOAD_DIR`       | `uploads`               | Folder for raw uploads (relative to `server/`)      |
| `CONVERTED_DIR`    | `converted`             | Folder for converted output (relative to `server/`) |
=======
| Variable | Default | Description |
|---|---|---|
| `PORT` | `5000` | Port the Express server listens on |
| `CLIENT_ORIGIN` | `http://localhost:5173` | Allowed CORS origin |
| `MAX_FILE_SIZE` | `52428800` (50MB) | Max upload size in bytes |
| `FILE_TTL_MINUTES` | `10` | Minutes before uploaded/converted files are deleted |
| `UPLOAD_DIR` | `uploads` | Folder for raw uploads (relative to `server/`) |
| `CONVERTED_DIR` | `converted` | Folder for converted output (relative to `server/`) |
>>>>>>> 2695ebc397fc2d1a5e8fd3a4ba211553d617420a

---

## 5. API reference

All responses are JSON of the shape `{ success: boolean, message: string, ... }`.

### `POST /upload`
<<<<<<< HEAD

=======
>>>>>>> 2695ebc397fc2d1a5e8fd3a4ba211553d617420a
Uploads a single file. `multipart/form-data` with a `file` field.

```
201 OK
{
  "success": true,
  "message": "File uploaded successfully.",
  "file": {
    "storedName": "b7f5f5c8-...-report.pdf",
    "originalName": "report.pdf",
    "size": 10143,
    "mimetype": "application/pdf",
    "expiresInMinutes": 10
  }
}
```

### `POST /convert/pdf-to-word`
<<<<<<< HEAD

=======
>>>>>>> 2695ebc397fc2d1a5e8fd3a4ba211553d617420a
Body: `{ "storedName": "<from upload response>" }`

```
200 OK
{
  "success": true,
  "message": "PDF converted to Word successfully.",
  "file": { "downloadName": "...-converted.docx", "originalPages": 3, "expiresInMinutes": 10 }
}
```

### `POST /convert/word-to-pdf`
<<<<<<< HEAD

=======
>>>>>>> 2695ebc397fc2d1a5e8fd3a4ba211553d617420a
Body: `{ "storedName": "<from upload response>" }`

```
200 OK
{
  "success": true,
  "message": "Word document converted to PDF successfully.",
  "file": { "downloadName": "...-converted.pdf", "expiresInMinutes": 10 }
}
```

### `GET /download/:filename`
<<<<<<< HEAD

=======
>>>>>>> 2695ebc397fc2d1a5e8fd3a4ba211553d617420a
Streams the converted file as an attachment.

---

## 6. How conversion works

- **PDF → Word:** text is extracted from the PDF with `pdf-parse`, then rebuilt into a
  `.docx` using the `docx` library. Paragraph breaks are preserved and short, capitalized
  lines are promoted to headings. Note that PDF is a visual/print format without a
  structured text model, so pixel-perfect layout (exact fonts, columns, positioning) cannot
  be perfectly reconstructed — this approach prioritizes clean, readable, editable output.
- **Word → PDF:** handled by invoking headless **LibreOffice** via `libreoffice-convert`,
  which renders the `.docx` natively — this preserves fonts, images, tables, and layout far
  more faithfully than a manual re-implementation.

---

## 7. Security measures implemented

- Filenames are sanitized (`sanitize-filename`) and re-generated with a UUID prefix before
  ever touching the filesystem.
- Uploads are restricted to `.pdf` and `.docx` by both extension **and** MIME type.
- Upload size is capped at 50MB (`multer` `limits.fileSize`).
- `/download/:filename` resolves strictly inside the `converted/` directory and rejects any
  path-traversal attempt.
- All uploaded and converted files are deleted automatically after 10 minutes via a
  scheduled job, plus a periodic sweep as a safety net (in case a server restart drops
  in-memory timers).
- Centralized error handling ensures internal error details/stack traces are never leaked
  to the client.

---

## 8. Troubleshooting

- **"Word to PDF" conversion fails** → make sure `soffice`/`libreoffice` is installed and on
  your `PATH`. Run `soffice --version` to confirm.
- **"PDF to Word" produces empty output** → the source PDF may be a scanned image with no
  extractable text (OCR is out of scope for this project).
- **CORS errors in production** → make sure `CLIENT_ORIGIN` in `server/.env` matches your
  deployed frontend's exact origin.
