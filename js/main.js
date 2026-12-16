import { HackerNewsService } from './api/hackerNewsService.js';
import { NewsManager } from './newsManager.js';
import { showNews, showMessage, showCounter, setButton } from './ui.js';

const newsManager = new NewsManager(new HackerNewsService());
const loadMoreButton = document.getElementById('load-more');

async function loadNews() {
  setButton(true, false);
  showMessage('Caricamento...');

  try {
    // la lista degli ID la scarico solo la prima volta
    if (newsManager.ids.length === 0) {
      await newsManager.loadIds();
    }
    const stories = await newsManager.loadNextNews();
    showNews(stories);
    showMessage('');
    showCounter(Math.min(newsManager.index, newsManager.ids.length), newsManager.ids.length);
  } catch (error) {
    console.error(error);
    showMessage('Errore nel caricamento delle news, riprova.', true);
  }

  setButton(false, newsManager.hasMoreNews());
}

loadMoreButton.addEventListener('click', loadNews);
loadNews();
