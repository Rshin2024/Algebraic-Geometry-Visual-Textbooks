import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: { port: 5173 },
  build: {
    chunkSizeWarningLimit: 4000,
    rollupOptions: {
      output: {
        // The concept registry and the components its entries use form a
        // (runtime-safe) import cycle; they must land in one chunk. Chapter
        // bodies are only ever reached by dynamic import, so they still split.
        manualChunks(id) {
          if (id.includes('/src/content/')) return undefined
          if (id.includes('/src/')) return 'book-core'
          if (id.includes('node_modules')) return 'vendor'
          return undefined
        },
      },
    },
  },
})
