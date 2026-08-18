import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/brygg/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        beers: resolve(__dirname, 'beers.html'),
        brewery: resolve(__dirname, 'brewery.html'),
        contact: resolve(__dirname, 'contact.html')
      }
    }
  }
})
