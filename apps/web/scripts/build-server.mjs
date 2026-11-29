import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { rolldown } from 'rolldown';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const webDir = path.resolve(scriptDir, '..');
const outFile = path.resolve(webDir, '../../dist/apps/web/server-entry.mjs');

await fs.mkdir(path.dirname(outFile), { recursive: true });

const bundle = await rolldown({
	input: path.join(webDir, 'server.ts'),
	platform: 'node',
	external: (id) => id.startsWith('node:') || (!id.startsWith('.') && !path.isAbsolute(id)),
});

try {
	await bundle.write({
		file: outFile,
		format: 'esm',
	});
} finally {
	await bundle.close();
}

console.log(`[build-server] Wrote ${path.relative(path.resolve(webDir, '../..'), outFile)}`);
