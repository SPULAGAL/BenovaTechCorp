/**
 * Process entry for `apps/web`, in development and in production.
 *
 * Owns the HTTP server: Express serves static assets and hands page/API
 * requests to React Router, while WebSocket upgrades on `/ws` go to the
 * realtime server from `server/app.ts` when enabled.
 */
import type { ErrorRequestHandler } from 'express';
import type { IncomingMessage } from 'node:http';
import type { Duplex } from 'node:stream';
import type { ViteDevServer } from 'vite';
import fs from 'node:fs';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import compression from 'compression';
import express from 'express';
import morgan from 'morgan';

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const isCompiledEntry = fs.existsSync(path.join(currentDir, 'client'));
const appDirectory = isCompiledEntry ? path.resolve(currentDir, '../../../apps/web') : currentDir;
const buildDirectory = isCompiledEntry ? currentDir : path.resolve(currentDir, '../../dist/apps/web');

// Load .env from apps/web or repo root when available (Node 20.12+/22+).
const loadEnvIfPresent = () => {
	const loadEnv = (process as NodeJS.Process & { loadEnvFile?: (path?: string) => void }).loadEnvFile;
	if (!loadEnv) {
		return;
	}

	for (const candidate of [path.join(appDirectory, '.env'), path.resolve(appDirectory, '../../.env')]) {
		if (fs.existsSync(candidate)) {
			try {
				loadEnv(candidate);
			} catch {
				// Ignore malformed/unreadable .env files and rely on host env vars.
			}
		}
	}
};

loadEnvIfPresent();

process.env.NODE_ENV ??= 'production';

const isDevelopment = process.env.NODE_ENV === 'development';
const rawPort = process.env.PORT;
const port: number | string = rawPort ? (/^\d+$/.test(rawPort) ? Number(rawPort) : rawPort) : 3000;
const host = process.env.HOST;
const serverAppEntry = path.join(appDirectory, 'server/app.ts');
const SERVER_APP_RELOAD_DELAY_MS = 300;
const REALTIME_PATH = '/ws';
const VITE_HMR_PROTOCOLS = new Set(['vite-hmr', 'vite-ping']);
const REQUEST_URL_BASE = 'http://localhost';

type ServerApp = typeof import('./server/app');

const app = express();
const httpServer = createServer(app);

app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(compression());
app.use((request, response, next) => {
	response.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=()');
	response.setHeader('Cross-Origin-Opener-Policy', 'same-origin');

	if (!isDevelopment) {
		response.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
	}

	if (!request.path.startsWith('/api/')) {
		response.setHeader('X-Content-Type-Options', 'nosniff');
		response.setHeader('X-Frame-Options', 'DENY');
		response.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

		if (!isDevelopment) {
			response.setHeader(
				'Content-Security-Policy',
				"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
			);
		}
	}

	next();
});
app.use((request, response, next) => {
	if (URL.canParse(request.url, REQUEST_URL_BASE)) {
		next();

		return;
	}

	response.status(400).end();
});

let activeServerApp: ServerApp | undefined;

const isRealtimeUpgrade = (request: IncomingMessage): boolean => {
	try {
		return new URL(request.url ?? '/', REQUEST_URL_BASE).pathname === REALTIME_PATH
			&& !VITE_HMR_PROTOCOLS.has(request.headers['sec-websocket-protocol']?.toString() ?? '');
	} catch {
		return false;
	}
};

const logSocketError = (error: unknown) => {
	console.warn('[server] upgrade socket error', error);
};

const activateServerApp = (serverApp: ServerApp): ServerApp => {
	if (activeServerApp && activeServerApp !== serverApp) {
		activeServerApp.realtime.close({ reason: 'code changed' });
	}

	activeServerApp = serverApp;

	return serverApp;
};

const escapeHtml = (text: string): string => text
	.replaceAll('&', '&amp;')
	.replaceAll('<', '&lt;')
	.replaceAll('>', '&gt;');

const sendServerAppErrorPage: ErrorRequestHandler = (error, request, response, next) => {
	if (response.headersSent || !request.accepts('html')) {
		next(error);

		return;
	}

	console.error(`[server] request failed: ${request.method} ${request.path}`, error);

	const detail = error instanceof Error ? error.stack ?? error.message : String(error);

	response.status(500).type('html').send(
		`<!doctype html><html><head><meta charset="utf-8"><title>Server error</title></head><body>`
		+ `<h1>Server Error</h1>`
		+ (isDevelopment ? `<pre>${escapeHtml(detail)}</pre>` : '<p>An unexpected error occurred.</p>')
		+ `</body></html>`,
	);
};

const loadDevelopmentServerApp = async (vite: ViteDevServer): Promise<ServerApp> => {
	const serverApp = await vite.ssrLoadModule(serverAppEntry) as ServerApp;

	return activateServerApp(serverApp);
};

const listen = () => {
	const onListening = () => {
		console.log(`[server] ${isDevelopment ? 'development' : 'production'} server listening on ${typeof port === 'string' ? port : `http://localhost:${port}`}`);
	};

	if (typeof port === 'string') {
		httpServer.listen(port, onListening);
		return;
	}

	if (host) {
		httpServer.listen(port, host, onListening);
		return;
	}

	httpServer.listen(port, onListening);
};

const serveDevelopment = async () => {
	const { createServer: createViteServer } = await import('vite');
	const vite = await createViteServer({
		root: appDirectory,
		server: { middlewareMode: true, ws: { server: httpServer } },
	});

	let reloadTimer: ReturnType<typeof setTimeout> | undefined;
	vite.watcher.on('all', () => {
		clearTimeout(reloadTimer);
		reloadTimer = setTimeout(() => {
			loadDevelopmentServerApp(vite).catch((error) => {
				if (error instanceof Error) {
					vite.ssrFixStacktrace(error);
				}

				console.error('[server] reloading server/app.ts failed', error);
			});
		}, SERVER_APP_RELOAD_DELAY_MS);
	});

	app.use(vite.middlewares);
	app.use(async (request, response, next) => {
		try {
			const serverApp = await loadDevelopmentServerApp(vite);

			await serverApp.app(request, response, next);
		} catch (error) {
			if (error instanceof Error) {
				vite.ssrFixStacktrace(error);
			}

			next(error);
		}
	});
	app.use(sendServerAppErrorPage);

	httpServer.on('upgrade', async (request: IncomingMessage, socket: Duplex, head: Buffer) => {
		if (!isRealtimeUpgrade(request)) {
			return;
		}

		try {
			const serverApp = await loadDevelopmentServerApp(vite);

			serverApp.realtime.handleUpgrade({ request, socket, head });
		} catch (error) {
			console.error('[server] realtime upgrade failed', error);
			socket.destroy();
		}
	});

	listen();

	return () => vite.close();
};

const serveProduction = async () => {
	const clientDirectory = path.join(buildDirectory, 'client');
	const serverApp = activateServerApp(
		await import(pathToFileURL(path.join(buildDirectory, 'server/index.js')).href) as ServerApp,
	);

	app.use('/assets', express.static(path.join(clientDirectory, 'assets'), { immutable: true, maxAge: '1y' }));
	app.use(express.static(clientDirectory, { maxAge: '1h' }));
	app.use(morgan('tiny'));
	app.use(serverApp.app);

	httpServer.on('upgrade', (request: IncomingMessage, socket: Duplex, head: Buffer) => {
		try {
			if (!serverApp.realtime.handleUpgrade({ request, socket, head })) {
				socket.on('error', logSocketError);
				socket.end('HTTP/1.1 404 Not Found\r\nConnection: close\r\n\r\n');
			}
		} catch (error) {
			console.error('[server] realtime upgrade failed', error);
			socket.destroy();
		}
	});

	listen();

	return async () => {};
};

let closeDependencies: () => Promise<void> = async () => {};

const start = async () => {
	closeDependencies = isDevelopment ? await serveDevelopment() : await serveProduction();
};

start().catch((error) => {
	console.error('[server] startup failed', error);
	process.exit(1);
});

const shutdown = async () => {
	activeServerApp?.realtime.close({ reason: 'server stopping' });
	httpServer.close();
	httpServer.closeAllConnections();
	await closeDependencies();
};

for (const signal of ['SIGTERM', 'SIGINT'] as const) {
	process.once(signal, () => {
		shutdown().catch(console.error);
	});
}
