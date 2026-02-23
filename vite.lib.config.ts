import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import dts from 'vite-plugin-dts'

export default defineConfig({
  plugins: [
    react(),
    dts({ include: ['src/island'] }),
  ],
  build: {
    lib: {
      entry: 'src/island/index.ts',
      formats: ['es'],
      fileName: 'index',
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime', 'motion'],
    },
    outDir: 'dist',
    emptyOutDir: true,
  },
})
