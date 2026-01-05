import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
  resolve: {
    alias: {
      hooks: path.resolve(__dirname, 'src/hooks/index.ts'),
      realtime: path.resolve(__dirname, 'src/realtime/index.ts'),
      components: path.resolve(__dirname, 'src/components/index.ts'),
      pages: path.resolve(__dirname, 'src/pages/index.ts'),
      shared: path.resolve(__dirname, '../src/shared/index.ts'),
      contexts: path.resolve(__dirname, 'src/contexts/index.ts'),
      hocs: path.resolve(__dirname, 'src/hocs/index.ts'),
    },
  },
});
