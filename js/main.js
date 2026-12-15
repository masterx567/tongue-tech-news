import { createHnService } from './api/hnService.js';
import { createNewsFeed } from './newsFeed.js';
import { renderNews } from './ui/render.js';

const list = document.getElementById('news-list');
const status = document.getElementById('status');
const button = document.getElementById('load-more');
const feed = createNewsFeed(createHnService());

async function loadMore() {
  button.disabled = true;
  status.className = 'status';
  status.textContent = 'Caricamento…';
  try {
    renderNews(list, await feed.loadNext());
    status.textContent = '';
  } catch (err) {
    status.className = 'status error';
    status.textContent = 'Errore nel caricamento delle notizie. Riprova.';
    console.error(err);
  } finally {
    button.disabled = false;
    button.hidden = !feed.hasMore();
  }
}

button.addEventListener('click', loadMore);
loadMore();
