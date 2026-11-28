import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// 로컬 개발: 화면(5173)과 API(8080)를 같은 출처처럼 보이게 해 CORS 없이 개발한다.
// 운영에서는 Nginx가 같은 역할을 한다 (GUIDE.md 3장, ADR-05).
const backend = 'http://localhost:8080'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': backend,
      '/oauth2': backend,
      '/login': backend,
    },
  },
})
