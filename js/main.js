import { HackerNewsService } from './api/hackerNewsService.js';
import { NewsManager } from './newsManager.js';
import { searchStories } from './utils.js';
import { renderNews, showSkeleton, removeSkeleton, showMessage, showCounter, setButton } from './ui.js';

const newsManager = new NewsManager(new HackerNewsService());
const loadMoreButton = document.getElementById('load-more');
const searchInput = document.getElementById('search');

// tutte le news scaricate finora
let allStories = [];

// Mostra solo le news che contengono la parola cercata
function updateList() {
  const visible = searchStories(allStories, searchInput.value);
  renderNews(visible);

  if (allStories.length > 0 && visible.length === 0) {
    // due frasi: il CSS le mette su due righe
    showMessage('Nessuna notizia trovata tra quelle caricate.\nProva a caricarne altre.');
  } else {
    showMessage('');
  }
}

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
    allStories = allStories.concat(stories);
    removeSkeleton();
    updateList();
    showCounter(Math.min(newsManager.index, newsManager.ids.length), newsManager.ids.length);
  } catch (error) {
    console.error(error);
    removeSkeleton();
    showMessage('Errore nel caricamento delle news, riprova.', true);
  }

  // se gli ID non sono arrivati lascio il pulsante, così si può riprovare
  setButton(false, newsManager.ids.length === 0 || newsManager.hasMoreNews());
}

searchInput.addEventListener('input', updateList);
loadMoreButton.addEventListener('click', loadNews);
loadNews();
