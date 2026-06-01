import { copyFileSync } from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

function normalizeBasePath(rawBasePath: string | undefined): string {
  if (!rawBasePath || rawBasePath.trim().length === 0) {
    return '/'
  }

  const trimmed = rawBasePath.trim()
  if (trimmed === '/') {
    return '/'
  }

  const withLeadingSlash = trimmed.startsWith('/') ? trimmed : `/${trimmed}`
  return withLeadingSlash.endsWith('/') ? withLeadingSlash : `${withLeadingSlash}/`
}

function githubPagesSpaFallback(): import('vite').Plugin {
  return {
    name: 'github-pages-spa-fallback',
    closeBundle() {
      const indexPath = path.resolve(__dirname, 'dist/index.html')
      copyFileSync(indexPath, path.resolve(__dirname, 'dist/404.html'))
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: normalizeBasePath(process.env.VITE_APP_BASE_PATH),
  plugins: [react(), githubPagesSpaFallback()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/firebase')) {
            return 'firebase'
          }
          if (id.includes('node_modules/framer-motion')) {
            return 'framer-motion'
          }
          if (id.includes('node_modules/liquid-glass-react')) {
            return 'liquid-glass'
          }
        },
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: './vitest.setup.ts',
    globals: true,
    include: ['tests/**/*.test.ts', 'tests/**/*.test.tsx'],
  },
})
