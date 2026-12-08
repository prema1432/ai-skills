import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
const deployedAt = new Date().toISOString()

export default defineConfig({
  plugins: [react()],
  define: {
    __DEPLOYED_AT__: JSON.stringify(deployedAt),
  },
})
