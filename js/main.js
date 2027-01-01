import { HackerNewsService } from './api/hackerNewsService.js';
import { NewsManager, NEWS_PER_PAGE } from './newsManager.js';
import { renderNews, showSkeleton, removeSkeleton, showSearchMessage, showError, showCounter, setButton } from './ui.js';

const NO_RESULTS_TEXT = 'Nessuna notizia trovata tra quelle caricate.\nProva a caricarne altre.';
const LOADING_ERROR_TEXT = 'Errore nel caricamento delle news, riprova.';

// service e manager
const newsManager = new NewsManager(new HackerNewsService());
const loadMoreButton = document.getElementById('load-more');
const searchInput = document.getElementById('search');

// Mostra le news che corrispondono alla ricerca
function updateList() {
  renderNews(newsManager.search(searchInput.value));
}

// Avvisa se la ricerca non trova niente
function updateSearchMessage() {
  showSearchMessage(newsManager.hasNoResults(searchInput.value) ? NO_RESULTS_TEXT : '');
}

// A ogni lettera scritta nella ricerca l'errore di caricamento non si tocca: lo gestisce loadNews
function onSearch() {
  updateList();
  updateSearchMessage();
}

// Carica le news
async function loadNews() {
  setButton(true, false);
  showError('');
  showSearchMessage('');
  showSkeleton(NEWS_PER_PAGE);

  try {
    await newsManager.loadNextNews();
    updateList();
    showCounter(newsManager.stories.length, newsManager.ids.length);
  } catch (error) {
    console.error(error);
    showError(LOADING_ERROR_TEXT);
  }

  updateSearchMessage();
  removeSkeleton();
  // pulsante visibile anche in caso di errore, per riprovare
  setButton(false, newsManager.hasMoreNews());
}

// eventi
searchInput.addEventListener('input', onSearch);
loadMoreButton.addEventListener('click', loadNews);

// avvio
loadNews();
