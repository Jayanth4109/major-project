import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
    plugins: [react(), tailwindcss()],
    resolve: { alias: { '@': fileURLToPath(new URL('.', import.meta.url)) } },
    // Production builds are served from the GitHub Pages project path.
    base: process.env.VITE_BASE_PATH || (command === 'build' ? '/major-project/' : '/'),
}))
