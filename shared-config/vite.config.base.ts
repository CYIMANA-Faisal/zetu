import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'
import { fileURLToPath } from 'url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

export const createViteConfig = (options: {
  root?: string
  build?: {
    outDir?: string
  }
} = {}) => {
  return defineConfig({
    plugins: [react(), tailwindcss()],
    root: options.root,
    build: {
      outDir: options.build?.outDir || 'dist',
    },
    resolve: {
      alias: {
        '@shared': resolve(__dirname, '../packages/shared'),
      },
    },
  })
}