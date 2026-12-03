/// <reference types="vitest" />
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';
import { renderAiInfoStaticHtml } from './src/utils/aiInfoStaticHtml';

function aiInfoPrerenderPlugin(): Plugin {
  return {
    name: 'ai-info-prerender',
    generateBundle(_options, bundle) {
      const cssAsset = Object.values(bundle).find(
        (item) => item.type === 'asset' && item.fileName.endsWith('.css')
      );
      if (!cssAsset) {
        throw new Error('Could not locate built CSS asset for /ai-info pre-render');
      }
      this.emitFile({
        type: 'asset',
        fileName: 'ai-info.html',
        source: renderAiInfoStaticHtml({ cssHref: '/' + cssAsset.fileName })
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        const rawUrl = req.url ?? '';
        const [reqPath, reqQuery] = rawUrl.split('?');
        if (reqPath === '/ai-info' || reqPath === '/ai-info/') {
          req.url = reqQuery ? `/ai-info.html?${reqQuery}` : '/ai-info.html';
        }
        next();
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), aiInfoPrerenderPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  server: {
    host: true,
    port: 5173,
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
  },
});
