import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { visualizer } from 'rollup-plugin-visualizer';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(
    {
      babel: {
        plugins: [
          ["babel-plugin-react-compiler", {}],
        ],
      },
    }), visualizer({
    open: true,
    filename: 'stats.html',
    gzipSize: true,
    brotliSize: true
  })],
})
