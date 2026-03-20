import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  root: './src/client',
  build: {
    outDir: '../../dist/client',
    emptyOutDir: true,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@/components': path.resolve(__dirname, './src/client/components'),
      '@/pages': path.resolve(__dirname, './src/client/pages'),
      '@/utils': path.resolve(__dirname, './src/client/utils'),
      '@/types': path.resolve(__dirname, './src/shared/types'),
      '@/server': path.resolve(__dirname, './src/server'),
    },
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
})