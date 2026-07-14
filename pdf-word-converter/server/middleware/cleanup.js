const fs = require('fs-extra');
const path = require('path');
const cron = require('node-cron');

const TTL_MINUTES = parseInt(process.env.FILE_TTL_MINUTES, 10) || 10;
const TTL_MS = TTL_MINUTES * 60 * 1000;

/**
 * Deletes a single file if it still exists. Fails silently (logs only) so a
 * missing file never crashes a request/response cycle.
 */
async function safeDelete(filePath) {
  try {
    if (await fs.pathExists(filePath)) {
      await fs.remove(filePath);
      console.log(`[CLEANUP] Deleted: ${path.basename(filePath)}`);
    }
  } catch (err) {
    console.error(`[CLEANUP] Failed to delete ${filePath}:`, err.message);
  }
}

/**
 * Schedules a one-off deletion of a file after the configured TTL.
 * Used right after a file is uploaded or converted.
 */
function scheduleDeletion(filePath) {
  setTimeout(() => safeDelete(filePath), TTL_MS);
}

/**
 * Sweeps a directory and removes any file older than the TTL.
 * Acts as a safety net in case a scheduled deletion was missed
 * (e.g. server restart wiped the in-memory timers).
 */
async function sweepDirectory(dir) {
  try {
    const files = await fs.readdir(dir);
    const now = Date.now();

    await Promise.all(
      files.map(async (file) => {
        const filePath = path.join(dir, file);
        if (file === '.gitkeep') return;
        try {
          const stats = await fs.stat(filePath);
          if (now - stats.mtimeMs > TTL_MS) {
            await safeDelete(filePath);
          }
        } catch (err) {
          // File may have been deleted already between readdir and stat
        }
      })
    );
  } catch (err) {
    console.error(`[CLEANUP] Failed to sweep ${dir}:`, err.message);
  }
}

/**
 * Starts a periodic cron job (every 5 minutes) that sweeps both the
 * uploads and converted directories for stale files.
 */
function startCleanupJob(uploadDir, convertedDir) {
  cron.schedule('*/5 * * * *', () => {
    console.log('[CLEANUP] Running scheduled sweep...');
    sweepDirectory(uploadDir);
    sweepDirectory(convertedDir);
  });

  // Also sweep once on startup in case files were left over from a previous run
  sweepDirectory(uploadDir);
  sweepDirectory(convertedDir);
}

module.exports = { scheduleDeletion, safeDelete, sweepDirectory, startCleanupJob, TTL_MINUTES };
