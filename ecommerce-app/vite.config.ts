import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [tailwindcss(), sveltekit()],

	server: {
		port: 5673,
		proxy: {
			'/api': {
				target: 'http://localhost:8080/api/',
				changeOrigin: true,
				rewrite: (path) => path.replace(/^\/api/, ''),
				secure: false
			}
		}
	}
});
