import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Repo is sharanyachaudhuri.github.io, so the site is served from the root.
export default defineConfig({
  plugins: [react()],
  base: '/',
})
