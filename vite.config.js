import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' + HashRouter: el sitio funciona en cualquier hosting estático
// (GitHub Pages, Netlify, un subdirectorio) sin reglas de reescritura.
// Three.js y Spline se cargan con import() dinámico, por eso salen en archivos aparte.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: { host: true },
  build: { chunkSizeWarningLimit: 900 },
})
