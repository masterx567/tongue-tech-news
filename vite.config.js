import { defineConfig } from 'vite';

export default defineConfig({
  // il sito è su GitHub Pages all'indirizzo .../tongue-tech-news/
  base: '/tongue-tech-news/',
  build: {
    rollupOptions: {
      // le pagine da mettere nella build: le notizie e la privacy
      input: {
        main: 'index.html',
        privacy: 'privacy.html',
      },
    },
  },
});
