import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { reactRouter } from '@react-router/dev/vite';
import { defineConfig } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const monorepoRoot = path.resolve(__dirname, '../..');

export default defineConfig({
	server: {
		port: 3000,
		host: '::',
		hmr: { overlay: false },
		fs: {
			strict: true,
			allow: [__dirname, path.join(monorepoRoot, 'node_modules')],
			deny: [
				'.env',
				'.env.*',
				'*.{crt,pem,key,p12,pfx,cer,der}',
				'.npmrc',
				'.yarnrc.yml',
				'**/.git/**',
				'**/*.server.*',
				'**/.server/**',
			],
		},
	},
	preview: {
		port: 3000,
		host: '::',
	},
	environments: {
		ssr: {
			build: {
				rollupOptions: {
					input: 'server/app.ts',
				},
			},
		},
	},
	optimizeDeps: {
		entries: ['src/components/**/*.tsx'],
	},
	resolve: {
		alias: {
			'@': path.resolve(__dirname, './src'),
		},
		extensions: ['.mjs', '.mts', '.ts', '.tsx', '.js', '.jsx', '.json'],
	},
	plugins: [reactRouter()],
});
