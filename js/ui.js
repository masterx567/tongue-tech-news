import { formatDate, timeAgo } from './utils/date.js';
import { getDiscussionLink, getDomain, getStoryLink } from './utils/links.js';
import { isPopular } from './utils/popularity.js';
import { getStoryTitle, plural } from './utils/text.js';

const newsList = document.getElementById('news-list');
const skeletonList = document.getElementById('skeleton-list');
const searchMessage = document.getElementById('search-status');
const errorMessage = document.getElementById('status');
const counter = document.getElementById('counter');
const loadMoreButton = document.getElementById('load-more');

// Crea un elemento HTML
function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

// Crea la card di una news
export function createNewsElement(story) {
  const li = createElement('li', 'news-card');

  // sito e badge
  const top = createElement('div', 'news-top');
  top.appendChild(createElement('span', 'news-source', getDomain(getStoryLink(story))));
  if (isPopular(story)) {
    top.appendChild(createElement('span', 'badge', 'Popolare'));
  }

  // titolo
  const title = createElement('h2', 'news-title');
  const link = createElement('a', '', getStoryTitle(story));
  link.href = getStoryLink(story);
  link.target = '_blank';
  title.appendChild(link);

  // dettagli
  const meta = createElement('p', 'news-meta');
  const score = createElement('span', '', `▲ ${plural(story.score || 0, 'punto', 'punti')}`);
  const comments = createElement('a', 'news-comments', `💬 ${plural(story.descendants || 0, 'commento', 'commenti')}`);
  comments.href = getDiscussionLink(story);
  comments.target = '_blank';
  const author = createElement('span', '', `di ${story.by || 'anonimo'}`);
  const date = createElement('span', 'news-date', `${timeAgo(story.time)} · ${formatDate(story.time)}`);

  meta.append(score, comments, author, date);
  li.append(top, title, meta);
  return li;
}

// Mostra le news
export function renderNews(stories) {
  newsList.innerHTML = '';
  stories.forEach((story) => {
    newsList.appendChild(createNewsElement(story));
  });
}

// Card di caricamento, in una lista separata dalle news
export function showSkeleton(quantity) {
  for (let i = 0; i < quantity; i++) {
    const li = createElement('li', 'news-card skeleton');
    li.append(
      createElement('div', 'sk-line short'),
      createElement('div', 'sk-line'),
      createElement('div', 'sk-line medium'),
    );
    skeletonList.appendChild(li);
  }
  newsList.setAttribute('aria-busy', 'true');
}

// Toglie le card di caricamento
export function removeSkeleton() {
  skeletonList.innerHTML = '';
  newsList.setAttribute('aria-busy', 'false');
}

// Messaggio della ricerca
export function showSearchMessage(text) {
  searchMessage.textContent = text;
}

// Errore di caricamento
export function showError(text) {
  errorMessage.textContent = text;
}

// Contatore
export function showCounter(seen, total) {
  counter.textContent = `Hai visto ${seen} notizie su ${total}`;
}

// Stato del pulsante
export function setButton(loading, visible) {
  loadMoreButton.disabled = loading;
  loadMoreButton.hidden = !visible;
}
