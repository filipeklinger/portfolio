import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
const now = new Date()

export default defineConfig({
  plugins: [react()],
  define: {
    // Mesmo cálculo de monthIndex, em src/hooks/useCurrentMonth.ts
    __BUILD_MONTH__: now.getFullYear() * 12 + now.getMonth(),
  },
})
