import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
<<<<<<< HEAD
  base:process.env.VITE_BASE_PATH || "/converter_file",
=======
>>>>>>> 2695ebc397fc2d1a5e8fd3a4ba211553d617420a
  server: {
    port: 5173,
    proxy: {
      // Forward API calls to the Express backend during local development
      '/upload': 'http://localhost:5000',
      '/convert': 'http://localhost:5000',
      '/download': 'http://localhost:5000',
      '/api': 'http://localhost:5000',
    },
  },
});
