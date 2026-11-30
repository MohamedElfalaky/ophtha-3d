import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: '/ophtha-3d/',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg'],
      manifest: {
        name: 'OphthaVision 3D — Ophthalmology Lecture Studio',
        short_name: 'OphthaVision 3D',
        description:
          'Interactive 3D Human Eye Anatomy, Pathology Atlas, and Optics & Refraction Simulator.',
        theme_color: '#070B12',
        background_color: '#070B12',
        display: 'standalone',
        orientation: 'landscape',
        start_url: '/ophtha-3d/',
        scope: '/ophtha-3d/',
        icons: [
          {
            src: 'icon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico}'],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
      },
    }),
  ],
});
