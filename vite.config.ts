import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'icons/*.png'],
      manifest: {
        name: 'Grammar & Use of English Workbook (B1–C2)',
        short_name: 'Workbook B1–C2',
        description:
          'Interactive offline English Grammar & Use of English workbook spanning CEFR B1 to C2.',
        theme_color: '#1B2A4A',
        background_color: '#FAF8F5',
        display: 'standalone',
        orientation: 'any',
        start_url: '/',
        scope: '/',
        icons: [
          {
            src: '/icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any maskable',
          },
          {
            src: '/icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,json,woff2}'],
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        skipWaiting: true,
      },
    }),
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/react/') || id.includes('/node_modules/react-dom/')) {
            return 'vendor-react';
          }
          if (id.includes('/node_modules/@supabase/')) {
            return 'vendor-supabase';
          }
          if (id.includes('/src/data/units/b1')) return 'curriculum-b1';
          if (id.includes('/src/data/units/b2')) return 'curriculum-b2';
          if (id.includes('/src/data/units/c1')) return 'curriculum-c1';
          if (id.includes('/src/data/units/c2')) return 'curriculum-c2';
          if (id.includes('/src/data/exams/') && id.includes('b1')) return 'exams-b1';
          if (id.includes('/src/data/exams/') && id.includes('b2')) return 'exams-b2';
          if (id.includes('/src/data/exams/') && id.includes('c1')) return 'exams-c1';
          if (id.includes('/src/data/exams/') && id.includes('c2')) return 'exams-c2';
          if (id.includes('/src/data/vocabulary/b1')) return 'vocabulary-b1';
          if (id.includes('/src/data/vocabulary/b2')) return 'vocabulary-b2';
          if (id.includes('/src/data/vocabulary/c1')) return 'vocabulary-c1';
          if (id.includes('/src/data/vocabulary/c2')) return 'vocabulary-c2';
          if (id.includes('/src/data/irregularVerbs')) return 'irregular-verbs';
          return undefined;
        },
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: [],
  },
});
