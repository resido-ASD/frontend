import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  const allowedHosts = env.VITE_ALLOWED_HOSTS
      ? env.VITE_ALLOWED_HOSTS.split(',')
      : ['localhost', '127.0.0.1']

  return {
    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, './src'),
        '@/domain': path.resolve(import.meta.dirname, './src/Domain'),
        '@/infrastructure': path.resolve(import.meta.dirname, './src/Infrastructure'),
        '@/presentation': path.resolve(import.meta.dirname, './src/View'),
        '@/components': path.resolve(import.meta.dirname, './src/View/components'),
        '@/pages': path.resolve(import.meta.dirname, './src/View/pages'),
        '@/hooks': path.resolve(import.meta.dirname, './src/View/hooks'),
        '@/handlers': path.resolve(import.meta.dirname, './src/View/handlers'),
        '@/types': path.resolve(import.meta.dirname, './src/types'),
        '@/utils': path.resolve(import.meta.dirname, './src/utils'),
      },
    },
    server: {
      port: 5173,
      strictPort: false,
      host: '0.0.0.0',
      allowedHosts: allowedHosts,
    },
    build: {
      outDir: 'dist',
      sourcemap: false,
      minify: false,
    },
  }
})