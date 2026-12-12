import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// Lets each lesson folder behave like its own single-page app, so that
// /lesson6/employees, /lesson9/update-employee/1 etc. reload correctly.
function lessonFallback(): Plugin {
  return {
    name: 'lesson-spa-fallback',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = req.url ?? '';
        const m = url.match(/^\/(lesson[1-9])(\/[^?]*)?(\?.*)?$/);
        if (m) {
          const rest = m[2] ?? '/';
          const isAsset = /\.[a-zA-Z0-9]+$/.test(rest) || rest.startsWith('/@') || rest.startsWith('/node_modules');
          if (!isAsset) req.url = `/${m[1]}/index.html`;
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), lessonFallback()],
  server: { port: 5173, strictPort: true },
});
