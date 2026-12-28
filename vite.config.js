import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import brand from './src/config/brand.js';

export default defineConfig({
  plugins: [react(), {
    name: 'brand-metadata',
    transformIndexHtml(html) {
      return html.replaceAll('{{title}}', `${brand.studioName} — ${brand.studioTagline}`)
        .replaceAll('{{description}}', `${brand.studioName} ile restoran yönetimi, online randevu ve işletmenize özel yazılım çözümlerini keşfedin.`);
    },
  }],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
        },
      },
    },
  },
});
