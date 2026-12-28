import { HackerNewsService } from './api/hackerNewsService.js';
import { NewsManager, NEWS_PER_PAGE } from './newsManager.js';
import { renderNews, showSkeleton, removeSkeleton, showMessage, showCounter, setButton } from './ui.js';

// service e manager
const newsManager = new NewsManager(new HackerNewsService());
const loadMoreButton = document.getElementById('load-more');
const searchInput = document.getElementById('search');

// Mostra le news che corrispondono alla ricerca
function updateList() {
  renderNews(newsManager.search(searchInput.value));
  showMessage(newsManager.hasNoResults(searchInput.value) ? 'Nessuna notizia trovata tra quelle caricate.\nProva a caricarne altre.' : '');
}

// Carica le news
async function loadNews() {
  setButton(true, false);
  showMessage('');
  showSkeleton(NEWS_PER_PAGE);

  try {
    await newsManager.loadNextNews();
    updateList();
    showCounter(newsManager.stories.length, newsManager.ids.length);
  } catch (error) {
    console.error(error);
    showMessage('Errore nel caricamento delle news, riprova.', true);
  }

  removeSkeleton();
  // pulsante visibile anche in caso di errore, per riprovare
  setButton(false, newsManager.hasMoreNews());
}

// eventi
searchInput.addEventListener('input', updateList);
loadMoreButton.addEventListener('click', loadNews);

// avvio
loadNews();
