// vite.config.mjs (or .js with "type": "module")
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'  // ← SWC version

export default defineConfig({
  plugins: [react()],
  server: {
    // Dev only: the frontend talks to the Express API on port 5001.
    // In production the frontend uses VITE_API_URL instead (see src/api.ts).
    proxy: {
      '/api': 'http://localhost:5001',
    },
  },
})
