import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
// relative base so the app works when served from /holiday/ under any host
export default defineConfig({
  base: './',
  plugins: [react()],
})
