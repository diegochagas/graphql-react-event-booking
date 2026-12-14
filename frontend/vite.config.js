import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Port 3000 and the build/ folder keep the paths the CRA setup used.
export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  build: { outDir: 'build' },
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.js'
  }
})
