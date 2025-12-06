/// <reference types="vitest/config" />

import tailwindcss from '@tailwindcss/vite';
import { TanStackRouterVite } from '@tanstack/router-plugin/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

import svgr from 'vite-plugin-svgr';
import tsconfigPaths from 'vite-tsconfig-paths';

// https://vite.dev/config/
export default defineConfig({
  publicDir: 'public',
  plugins: [
    TanStackRouterVite({
      target: 'react',
      autoCodeSplitting: true,
      routesDirectory: './src/app/routes',
    }),
    svgr(),
    react(),
    tsconfigPaths(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['src/setupTests.ts'],
    coverage: {
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/setupTests.ts', 'src/vite-env.d.ts', 'src/routeTree.gen.ts', '**/*.route.tsx'],
      reporter: ['text', 'json', 'html'],
    },
  },
});
