import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://195.201.138.202:8026',
        changeOrigin: true,
        secure: false,
      }
    }
  }
})