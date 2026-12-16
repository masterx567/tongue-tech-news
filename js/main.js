import { HackerNewsService } from './api/hackerNewsService.js';
import { NewsManager } from './newsManager.js';
import { showNews, showSkeleton, removeSkeleton, showMessage, showCounter, setButton } from './ui.js';

const newsManager = new NewsManager(new HackerNewsService());
const loadMoreButton = document.getElementById('load-more');

async function loadNews() {
  setButton(true, false);
  showMessage('');
  showSkeleton(10);

  try {
    // la lista degli ID la scarico solo la prima volta
    if (newsManager.ids.length === 0) {
      await newsManager.loadIds();
    }
    const stories = await newsManager.loadNextNews();
    removeSkeleton();
    showNews(stories);
    showCounter(Math.min(newsManager.index, newsManager.ids.length), newsManager.ids.length);
  } catch (error) {
    console.error(error);
    removeSkeleton();
    showMessage('Errore nel caricamento delle news, riprova.', true);
  }

  // se gli ID non sono arrivati lascio il pulsante, così si può riprovare
  setButton(false, newsManager.ids.length === 0 || newsManager.hasMoreNews());
}

loadMoreButton.addEventListener('click', loadNews);
loadNews();
