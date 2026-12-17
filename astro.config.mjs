import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'

// A production preview can run alongside astro dev. Its prebundled React
// runtime does not export jsxDEV, so the two servers must not share it.
const production = process.env.NODE_ENV === 'production'

export default defineConfig({
  base: process.env.PAGES_BASE || '/',
  integrations: [react()],
  vite: {
    cacheDir: production ? 'node_modules/.vite-production' : 'node_modules/.vite-dev',
    plugins: [tailwindcss()],
  },
})
