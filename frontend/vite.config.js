import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Use a different port than the backend to avoid conflicts
    port: 5173,
    host: true,    // accessible from network (optional)
    proxy: {
      '/api': {
        // Point to your backend (Express in Backend/server.js uses PORT 5000 by default)
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
        // Remove /api prefix since backend routes are mounted at /user, /course, etc.
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  }
})