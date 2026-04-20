import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  // console.log('Proxy target:', env.VITE_SECURITY_API)
  return {
    plugins: [react()],
    server: {
      proxy: {
        '/Security': {
          target: env.VITE_SECURITY_API,
          changeOrigin: true,
          secure: false
        }
      }
    }
  }
})