import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    lib: {
      // Defines the entry point for your library items
      entry: resolve(__dirname, 'src/index.js'),
      name: 'Nimin',
      // The output filename formats
      fileName: (format) => `nimin.${format}.js`,
      formats: ['es', 'cjs']
    },
    rollupOptions: {
      // Ensure external dependencies aren't bundled into your library
      external: [],
      output: {
        globals: {}
      }
    }
  }
});