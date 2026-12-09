import { defineConfig } from 'vitest/config'

export default defineConfig({
  base: '/guild-street/',
  build: {
    target: 'es2022',
    outDir: 'dist',
    assetsDir: 'assets',
  },
  server: { host: '127.0.0.1', port: 5173 },
  test: { environment: 'node', include: ['src/**/*.test.ts'] },
})
