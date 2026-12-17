import react from '@vitejs/plugin-react';
import browserslist from 'browserslist';
import { browserslistToTargets } from 'lightningcss';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
	plugins: [react()],
	css: {
		transformer: 'lightningcss',
		lightningcss: {
			targets: browserslistToTargets(browserslist()),
		},
	},
	build: {
		cssMinify: 'lightningcss',
	},
	server: {
		proxy: {
			'/api': 'http://127.0.0.1:3000',
		},
	},
});
