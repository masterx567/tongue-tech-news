import { HackerNewsService } from './api/hackerNewsService.js';
import { NewsManager, NEWS_PER_PAGE } from './newsManager.js';
import { searchStories } from './utils.js';
import { renderNews, showSkeleton, removeSkeleton, showMessage, showCounter, setButton } from './ui.js';

// service e manager
const newsManager = new NewsManager(new HackerNewsService());
const loadMoreButton = document.getElementById('load-more');
const searchInput = document.getElementById('search');

// tutte le news scaricate finora
let allStories = [];
let isLoading = false;

// Aggiorna la lista con la ricerca
function updateList() {
  const visible = searchStories(allStories, searchInput.value);
  renderNews(visible);

  // durante il caricamento le news stanno ancora arrivando
  if (!isLoading && allStories.length > 0 && visible.length === 0) {
    showMessage('Nessuna notizia trovata tra quelle caricate.\nProva a caricarne altre.');
  } else {
    showMessage('');
  }
}

// Carica le news
async function loadNews() {
  isLoading = true;
  setButton(true, false);
  showMessage('');
  showSkeleton(NEWS_PER_PAGE);

  try {
    // ID scaricati solo la prima volta
    if (newsManager.ids.length === 0) {
      await newsManager.loadIds();
    }
    const stories = await newsManager.loadNextNews();
    allStories = allStories.concat(stories);
    isLoading = false;
    removeSkeleton();
    updateList();
    showCounter(allStories.length, newsManager.ids.length);
  } catch (error) {
    console.error(error);
    isLoading = false;
    removeSkeleton();
    showMessage('Errore nel caricamento delle news, riprova.', true);
  }

  // pulsante visibile anche in caso di errore, per riprovare
  setButton(false, newsManager.ids.length === 0 || newsManager.hasMoreNews());
}

// eventi
searchInput.addEventListener('input', updateList);
loadMoreButton.addEventListener('click', loadNews);

// avvio
loadNews();
