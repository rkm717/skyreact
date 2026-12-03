import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Set BASE_PATH when the site is served from a sub-folder, e.g.
//   BASE_PATH=/skyreact/react-app/dist/ npm run build
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
  define: {
    // Cache-busting query for the stylesheets in public/css.
    __BUILD_ID__: JSON.stringify(Date.now().toString(36)),
  },
  server: { host: true, port: 5173 },
  build: {
    // Vite's own bundles go to dist/static so they never mix with public/assets.
    assetsDir: 'static',
  },
});
