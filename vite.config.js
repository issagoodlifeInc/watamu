// vite.config.mjs (or .js with "type": "module")
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'  // ← SWC version

export default defineConfig({
  plugins: [react()],
})