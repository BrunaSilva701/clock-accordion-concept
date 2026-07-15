import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  //Deploy do projeto
  base:"/Relogio/",
  plugins: [react()],
})

