import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/vat-ly-1-on-thi/',
  plugins: [react(), tailwindcss()],
});
