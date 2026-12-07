import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base './' so the build works from any sub-path (GitHub Pages project site).
export default defineConfig({
  base: './',
  plugins: [react()],
})
