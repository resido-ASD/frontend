import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@/domain': path.resolve(__dirname, './src/Domain'),
      '@/infrastructure': path.resolve(__dirname, './src/Infrastructure'),
      '@/presentation': path.resolve(__dirname, './src/View'),
      '@/components': path.resolve(__dirname, './src/View/components'),
      '@/pages': path.resolve(__dirname, './src/View/pages'),
      '@/hooks': path.resolve(__dirname, './src/View/hooks'),
      '@/handlers': path.resolve(__dirname, './src/View/handlers'),
      '@/types': path.resolve(__dirname, './src/types'),
      '@/utils': path.resolve(__dirname, './src/utils'),
    },
  },
  server: {
    port: 5173,
    strictPort: false,
    host: '0.0.0.0',
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: false,
  },
  esbuild: {
    exclude: ['node_modules'],
  },
})