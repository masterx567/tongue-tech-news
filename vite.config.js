import { defineConfig } from 'vite';

export default defineConfig({
  // GitHub Pages serve l'app sotto /tongue-tech-news/
  base: '/tongue-tech-news/',
  build: {
    // il sito ha due pagine: le notizie e la privacy policy
    rollupOptions: {
      input: {
        main: 'index.html',
        privacy: 'privacy.html',
      },
    },
  },
});
