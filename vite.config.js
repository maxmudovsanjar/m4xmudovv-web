import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({ plugins: [react(), tailwindcss()],
  // In local dev, /api/release is served from the deployed site (or run `vercel dev` to use the local function).
  build: { target: 'es2020', rollupOptions: { output: { manualChunks(id) { if (id.includes('node_modules/react')) return 'react'; if (id.includes('node_modules/motion') || id.includes('node_modules/framer-motion')) return 'motion' } } } },
  server: { proxy: { '/api': { target: 'https://m4xmudovv-web.vercel.app', changeOrigin: true } } },
})
