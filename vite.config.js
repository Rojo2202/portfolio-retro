import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Rutas relativas: el sitio funciona en cualquier carpeta, como en GitHub Pages
  base: './',
  plugins: [react()],
})
