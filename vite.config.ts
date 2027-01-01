import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Bundle dependencies into the build-time render (see scripts/prerender.js)
  ssr: {
    noExternal: true,
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
