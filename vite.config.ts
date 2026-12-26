import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  build: isSsrBuild
    ? { copyPublicDir: false }
    : { rollupOptions: { input: ['index.html', 'udr-go.html', 'skyguard-ai.html'] } },
}))
