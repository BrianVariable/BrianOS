import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import legacy from '@vitejs/plugin-legacy';
import { VitePWA } from 'vite-plugin-pwa';
// BrianOS targets an original iPad Air on iOS 12.5.7 (Safari 12, 1GB RAM).
// The legacy plugin transpiles + polyfills everything down to Safari 12 and,
// with renderModernChunks:false, emits a SINGLE SystemJS bundle that every
// browser loads (no module/nomodule split) — the most reliable option for a
// single ancient target device.
export default defineConfig(function (_a) {
    var mode = _a.mode;
    return ({
        // Project page is served from https://<user>.github.io/BrianOS/.
        base: mode === 'production' ? '/BrianOS/' : '/',
        plugins: [
            react(),
            legacy({
                targets: ['iOS >= 12', 'Safari >= 12'],
                renderModernChunks: false,
                modernPolyfills: true,
                polyfills: true,
            }),
            VitePWA({
                registerType: 'autoUpdate',
                includeAssets: ['icon.svg', 'apple-touch-icon.png'],
                workbox: {
                    globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
                    // Keep everything self-contained and offline-first.
                    navigateFallback: 'index.html',
                },
                manifest: {
                    name: 'BrianOS',
                    short_name: 'BrianOS',
                    description: 'A lightweight app launcher and dashboard for a legacy iPad.',
                    theme_color: '#0b1020',
                    background_color: '#0b1020',
                    display: 'standalone',
                    orientation: 'any',
                    icons: [
                        {
                            src: 'icon-192.png',
                            sizes: '192x192',
                            type: 'image/png',
                        },
                        {
                            src: 'icon-512.png',
                            sizes: '512x512',
                            type: 'image/png',
                        },
                        {
                            src: 'icon.svg',
                            sizes: 'any',
                            type: 'image/svg+xml',
                            purpose: 'any',
                        },
                    ],
                },
            }),
        ],
        build: {
            // The legacy plugin owns JS transpile targets (via its `targets` option).
            // In legacy-only mode CSS is injected at runtime by the SystemJS entry.
            // Avoid emitting CSS syntax Safari 12 can't parse.
            cssTarget: 'safari12',
            minify: 'terser',
        },
    });
});
