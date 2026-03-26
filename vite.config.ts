/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      strategies: 'injectManifest',
      srcDir: 'src',
      filename: 'sw.ts',
      includeAssets: ['favicon.svg', 'icons/*.png'],
      manifest: {
        name: 'C.H.E.C.K.-I.N.',
        short_name: 'CHECK-IN',
        description: 'A private daily reset companion',
        theme_color: '#3E6178',
        background_color: '#F7F6F2',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
        icons: [
          { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: '/icons/icon-512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      injectManifest: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
      },
    }),
  ],
  test: {
    environment: 'node',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    environmentMatchGlobs: [
      ['tests/navigation.test.tsx', 'jsdom'],
      ['tests/video-card.test.tsx', 'jsdom'],
      ['tests/onboarding-flow.test.tsx', 'jsdom'],
      ['tests/home-screen.test.tsx', 'jsdom'],
      ['tests/checkin-store.test.ts', 'jsdom'],
      ['tests/checkin-data.test.ts', 'jsdom'],
      ['tests/guided-step.test.tsx', 'jsdom'],
      ['tests/step-overview.test.tsx', 'jsdom'],
      ['tests/completion-screen.test.tsx', 'jsdom'],
      ['tests/calendar-grid.test.ts', 'jsdom'],
      ['tests/calendar-screen.test.tsx', 'jsdom'],
      ['tests/trend-view.test.tsx', 'jsdom'],
      ['tests/daily-prompt.test.ts', 'jsdom'],
      ['tests/notifications.test.ts', 'jsdom'],
      ['tests/learn-screen.test.tsx', 'jsdom'],
      ['tests/settings-screen.test.tsx', 'jsdom'],
      ['tests/data-management.test.tsx', 'jsdom'],
    ],
  },
});
