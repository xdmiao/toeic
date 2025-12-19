import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [
        react(),
        VitePWA({
          filename: 'pwa-sw.js',
          registerType: 'autoUpdate',
          includeAssets: ['icon.jpg', 'favicon.svg', 'robots.txt'],
          manifest: {
            name: 'TOEIC Lexicon AI 智能托业单词',
            short_name: 'TOEIC Lex',
            description: 'AI 驱动的专业托业单词学习助手',
            start_url: '/',
            display: 'standalone',
            orientation: 'portrait',
            background_color: '#f8fafc',
            theme_color: '#f59e0b',
            icons: [
              {
                src: '/icon.jpg',
                sizes: '192x192',
                type: 'image/jpeg',
                purpose: 'any'
              },
              {
                src: '/icon.jpg',
                sizes: '512x512',
                type: 'image/jpeg',
                purpose: 'maskable'
              }
            ],
            categories: ['education', 'productivity'],
            lang: 'zh-CN'
          },
          workbox: {
            runtimeCaching: [
              {
                urlPattern: /^https?:.*\.(png|jpg|jpeg|svg|gif|webp)$/,
                handler: 'CacheFirst',
                options: {
                  cacheName: 'images',
                  expiration: { maxEntries: 50, maxAgeSeconds: 60 * 60 * 24 * 30 }
                }
              },
              {
                urlPattern: /^https?:.*\/api\/.*$/,
                handler: 'NetworkFirst',
                options: { cacheName: 'api', networkTimeoutSeconds: 10 }
              }
            ]
          }
        })
      ],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
