import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {VitePWA} from 'vite-plugin-pwa';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: [],
        manifest: {
          id: '/',
          name: 'Sumit Kumar Portfolio',
          short_name: 'Sumit',
          description:
            'Portfolio of Sumit Kumar, Statistics & Computing undergraduate at Banaras Hindu University.',
          theme_color: '#0D111A',
          background_color: '#0D111A',
          display: 'standalone',
          start_url: '/',
          scope: '/',
          icons: [
            {
              src: '/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          skipWaiting: true,
          clientsClaim: true,
          cleanupOutdatedCaches: true,
          maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
          globPatterns: ['**/*.{js,css,html,ico,png,jpg,jpeg,svg,webp,woff,woff2}'],
          globIgnores: ['**/assets/aistudio/*.pdf'],
          // Disabled so our NetworkFirst navigation route runs FIRST for fresh deployments
          navigateFallback: null,
          runtimeCaching: [
            // Never cache /admin page requests
            {
              urlPattern: ({url}) =>
                url.pathname === '/admin' || url.pathname.startsWith('/admin/'),
              handler: 'NetworkOnly',
            },
            // Never cache login / auth requests
            {
              urlPattern: ({url}) => url.pathname.includes('/auth/v1/'),
              handler: 'NetworkOnly',
            },
            // Never cache drafts, admin listings, or non-GET Supabase requests
            {
              urlPattern: ({request, url}) =>
                url.pathname.includes('/rest/v1/posts') &&
                (request.method !== 'GET' ||
                  url.searchParams.get('published') !== 'eq.true'),
              handler: 'NetworkOnly',
            },
            // Fetch fresh published blog posts first, fall back to cache offline
            {
              urlPattern: ({request, url}) =>
                request.method === 'GET' &&
                url.pathname.endsWith('/rest/v1/posts') &&
                url.searchParams.get('published') === 'eq.true',
              handler: 'NetworkFirst',
              options: {
                cacheName: 'published-posts-cache',
                networkTimeoutSeconds: 4,
                expiration: {
                  maxEntries: 30,
                  maxAgeSeconds: 60 * 60 * 24 * 7,
                },
                cacheableResponse: {
                  statuses: [200],
                },
              },
            },
            // Fetch fresh HTML first for main pages and blog post routes (never /admin)
            {
              urlPattern: ({request, url}) =>
                request.mode === 'navigate' &&
                url.pathname !== '/admin' &&
                !url.pathname.startsWith('/admin/'),
              handler: 'NetworkFirst',
              options: {
                cacheName: 'pages-cache',
                networkTimeoutSeconds: 4,
                expiration: {
                  maxEntries: 20,
                  maxAgeSeconds: 60 * 60 * 24 * 7,
                },
                cacheableResponse: {
                  statuses: [200],
                },
                plugins: [
                  {
                    handlerDidError: async () => {
                      const cached = await caches.match('/index.html', {
                        ignoreSearch: true,
                      });
                      return cached || Response.error();
                    },
                  },
                ],
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: true,
          type: 'module',
        },
      }),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
