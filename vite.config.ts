import { defineConfig } from 'vite' // Asegúrate de que esta línea esté presente
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

function customResolver() {
  return {
    name: 'custom--resolver',
    resolveId(id) {
    
      if (id.startsWith('/')) {
        const filename = id.replace('/', '')
        return path.resolve(__dirname, 'src/s', filename)
      }
    },
  }
}

export default defineConfig({
  plugins: [
    customResolver(),
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },

  sInclude: ['**/*.svg', '**/*.csv'],
})