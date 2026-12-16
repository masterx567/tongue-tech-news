import { formatDate, timeAgo, isPopular, plural, getDomain, getStoryLink, getStoryTitle } from './utils.js';

const newsList = document.getElementById('news-list');
const statusMessage = document.getElementById('status');
const counter = document.getElementById('counter');
const loadMoreButton = document.getElementById('load-more');

// Crea un elemento HTML con una classe e un testo (così non ripeto sempre le stesse 3 righe)
function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.classList.add(className);
  if (text) element.textContent = text; // textContent e non innerHTML, per sicurezza
  return element;
}

// Crea il <li> di una news.
// Il link del titolo copre tutta la card (vedi .news-title a::after nel CSS),
// così si può toccare ovunque. Il link ai commenti resta cliccabile sopra.
export function createNewsElement(story) {
  const li = createElement('li', 'news-card');

  // riga in alto: sito di provenienza e badge "Popolare"
  const top = createElement('div', 'news-top');
  top.appendChild(createElement('span', 'news-source', getDomain(getStoryLink(story))));
  if (isPopular(story)) {
    top.appendChild(createElement('span', 'badge', 'Popolare'));
  }

  // titolo con il link all'articolo
  const title = createElement('h2', 'news-title');
  const link = createElement('a', '', getStoryTitle(story));
  link.href = getStoryLink(story);
  link.target = '_blank';
  title.appendChild(link);

  // riga in basso: punti, commenti, autore e data
  const meta = createElement('p', 'news-meta');
  const score = createElement('span', '', `▲ ${plural(story.score || 0, 'punto', 'punti')}`);
  const comments = createElement('a', 'news-comments', `💬 ${plural(story.descendants || 0, 'commento', 'commenti')}`);
  comments.href = `https://news.ycombinator.com/item?id=${story.id}`;
  comments.target = '_blank';
  const author = createElement('span', '', `di ${story.by || 'anonimo'}`);
  const date = createElement('span', 'news-date', `${timeAgo(story.time)} · ${formatDate(story.time)}`);

  meta.append(score, comments, author, date);
  li.append(top, title, meta);
  return li;
}

// Svuota la lista e mostra solo le news passate (serve per la ricerca)
export function renderNews(stories) {
  newsList.innerHTML = '';
  stories.forEach((story) => {
    newsList.appendChild(createNewsElement(story));
  });
}

// Card grigie che lampeggiano mentre aspetto le news (come Instagram o YouTube)
export function showSkeleton(quantity) {
  for (let i = 0; i < quantity; i++) {
    const li = document.createElement('li');
    li.classList.add('news-card', 'skeleton');
    li.setAttribute('aria-hidden', 'true');
    li.innerHTML = '<div class="sk-line short"></div><div class="sk-line"></div><div class="sk-line medium"></div>';
    newsList.appendChild(li);
  }
  newsList.setAttribute('aria-busy', 'true');
}

// Toglie le card grigie quando le news sono arrivate
export function removeSkeleton() {
  document.querySelectorAll('.skeleton').forEach((card) => card.remove());
  newsList.setAttribute('aria-busy', 'false');
}

// Scrive un messaggio sotto la lista (rosso se è un errore)
export function showMessage(text, isError = false) {
  statusMessage.textContent = text;
  statusMessage.classList.toggle('error', isError);
}

// Es. "Hai visto 20 notizie su 500"
export function showCounter(seen, total) {
  counter.textContent = `Hai visto ${seen} notizie su ${total}`;
}

// loading = disattiva il pulsante, visible = lo mostra o lo nasconde
export function setButton(loading, visible) {
  loadMoreButton.disabled = loading;
  loadMoreButton.hidden = !visible;
}
