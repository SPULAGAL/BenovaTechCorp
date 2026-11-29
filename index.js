import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

process.on('uncaughtException', (err) => {
	console.error('[startup] Uncaught exception:', err);
});

process.on('unhandledRejection', (reason) => {
	console.error('[startup] Unhandled rejection:', reason);
});

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const entryPath = path.join(rootDir, 'dist/apps/web/server-entry.mjs');

if (!fs.existsSync(entryPath)) {
	console.error('[startup] Missing dist/apps/web/server-entry.mjs. Run "npm run build" first.');
	process.exit(1);
}

import(pathToFileURL(entryPath).href).catch((err) => {
	console.error('[startup] Failed to load server entry:', err);
	process.exit(1);
});
