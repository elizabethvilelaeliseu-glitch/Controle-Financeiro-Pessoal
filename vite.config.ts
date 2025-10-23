import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// ⚙️ Configuração para GitHub Pages
// O valor de "base" deve ser o nome do seu repositório precedido de uma barra
export default defineConfig({
  plugins: [react()],
  base: '/meu-controle-financeiro/', // importante para GitHub Pages
  build: {
    outDir: 'dist',
  },
})
