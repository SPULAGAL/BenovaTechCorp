import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const entryPath = path.join(rootDir, 'dist/apps/web/server-entry.mjs');

if (!fs.existsSync(entryPath)) {
	console.error('[startup] Missing dist/apps/web/server-entry.mjs. Run "npm run build" first.');
	process.exit(1);
}

await import(pathToFileURL(entryPath).href);
