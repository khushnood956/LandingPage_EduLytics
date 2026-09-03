import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/',
  server: {
    allowedHosts: ['my-local-domain.test', 'frontend_web', 'upturned-babble-railway.ngrok-free.dev'],
    host: '0.0.0.0',
    port: 5173,
    watch: {
      ignored: ['**/EDULATICS-LOGO-BLACK_FONT.png', '**/EDULATICS-LOGO-BLACK_FONT_TRIMMED.png'],
    },
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
  },
});
