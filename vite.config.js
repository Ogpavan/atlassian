import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: {
    dedupe: ['react', 'react-dom', '@emotion/react']
  },
  optimizeDeps: {
    include: ['@emotion/react', '@emotion/styled']
  }
})
