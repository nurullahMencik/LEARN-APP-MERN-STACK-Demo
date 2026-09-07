import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// package.json içindeki "proxy" alanı Create React App'e özgüdür; Vite onu
// yok sayar. Yerel geliştirmede backend'e vekillik etmesi için proxy'yi
// burada tanımlıyoruz.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: process.env.VITE_API_URL || 'http://localhost:5000',
        changeOrigin: true,
      },
      '/uploads': {
        target: process.env.VITE_API_URL || 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
})
