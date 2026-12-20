import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Local: `/` · GitHub Pages: `/joy3/` (set GITHUB_PAGES=1 in Actions)
export default defineConfig({
  base: process.env.GITHUB_PAGES === '1' ? '/joy3/' : '/',
  plugins: [react(), tailwindcss()],
  server: { port: 5180, host: '127.0.0.1' },
})
