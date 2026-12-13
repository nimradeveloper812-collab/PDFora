import { localModels } from './src/services/documentLanguages.js';
import { cpSync } from 'node:fs';
import express from 'express';
import { defineConfig } from 'vite';
import officeApi from './officeApi.js';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const resources = ['cmaps', 'standard_fonts', 'wasm', 'iccs'];
const ocrFiles = {
  'worker.min.js': 'node_modules/tesseract.js/dist/worker.min.js',
};
for (const code of localModels) {
  const name = code + '.traineddata.gz';
  ocrFiles[name] = 'node_modules/@tesseract.js-data/' + code + '/4.0.0_best_int/' + name;
}
for (const variant of ['', '-simd', '-relaxedsimd']) {
  const name = 'tesseract-core' + variant + '-lstm.wasm.js';
  ocrFiles[name] = 'node_modules/tesseract.js-core/' + name;
}

function mountOffice(server) {
  server.middlewares.use((req, res, next) => {
    if (req.url.startsWith('/api/pdf/')) return officeApi(req, res, next);
    next();
  });
}

export default defineConfig({
  plugins: [
    {
      name: 'office-conversion',
      configureServer(server) {
        mountOffice(server);
        for (const [name, path] of Object.entries(ocrFiles)) {
          server.middlewares.use('/ocr/' + name, (req, res, next) => {
            req.url = '/' + name;
            express.static(path.slice(0, -name.length))(req, res, next);
          });
        }
        for (const dir of resources) {
          server.middlewares.use('/pdfjs/' + dir, express.static('node_modules/pdfjs-dist/' + dir));
        }
      },
      configurePreviewServer: mountOffice,
      writeBundle({ dir: outDir }) {
        for (const [name, path] of Object.entries(ocrFiles)) {
          cpSync(path, outDir + '/ocr/' + name);
        }
        for (const dir of resources) {
          cpSync('node_modules/pdfjs-dist/' + dir, outDir + '/pdfjs/' + dir, { recursive: true });
        }
      },
    },
    react(),
    tailwindcss()
  ],
  server: {
    allowedHosts: true,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        secure: false
      }
    }
  },
  preview: {
    allowedHosts: true,
  },
  build: {
    chunkSizeWarningLimit: 2000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom') || id.includes('react-router-dom') || id.includes('react-helmet-async')) {
              return 'react-core';
            }
            if (id.includes('lucide-react')) {
              return 'icons';
            }
          }
        },
      },
    },
  },
});
