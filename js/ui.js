import { formatDate, timeAgo, isPopular, plural, getDomain, getStoryLink, getStoryTitle } from './utils.js';

const newsList = document.getElementById('news-list');
const statusMessage = document.getElementById('status');
const counter = document.getElementById('counter');
const loadMoreButton = document.getElementById('load-more');

// Crea il <li> di una news.
// Il link del titolo copre tutta la card (vedi .news-title a::after nel CSS),
// così si può toccare ovunque. Il link ai commenti resta cliccabile sopra.
export function createNewsElement(story) {
  const li = document.createElement('li');
  li.classList.add('news-card');

  // riga in alto: sito di provenienza e badge "Popolare"
  const top = document.createElement('div');
  top.classList.add('news-top');
  const source = document.createElement('span');
  source.classList.add('news-source');
  source.textContent = getDomain(getStoryLink(story));
  top.appendChild(source);
  if (isPopular(story)) {
    const badge = document.createElement('span');
    badge.classList.add('badge');
    badge.textContent = 'Popolare';
    top.appendChild(badge);
  }

  const title = document.createElement('h2');
  title.classList.add('news-title');
  const link = document.createElement('a');
  link.href = getStoryLink(story);
  link.target = '_blank';
  link.textContent = getStoryTitle(story); // textContent e non innerHTML, per sicurezza
  title.appendChild(link);

  // riga in basso: punti, commenti, autore e data
  const meta = document.createElement('p');
  meta.classList.add('news-meta');

  const score = document.createElement('span');
  score.textContent = `▲ ${plural(story.score || 0, 'punto', 'punti')}`;

  const comments = document.createElement('a');
  comments.classList.add('news-comments');
  comments.href = `https://news.ycombinator.com/item?id=${story.id}`;
  comments.target = '_blank';
  comments.textContent = `💬 ${plural(story.descendants || 0, 'commento', 'commenti')}`;

  const author = document.createElement('span');
  author.textContent = `di ${story.by || 'anonimo'}`;

  const date = document.createElement('span');
  date.classList.add('news-date');
  date.textContent = `${timeAgo(story.time)} · ${formatDate(story.time)}`;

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

export function removeSkeleton() {
  document.querySelectorAll('.skeleton').forEach((card) => card.remove());
  newsList.setAttribute('aria-busy', 'false');
}

export function showMessage(text, isError = false) {
  statusMessage.textContent = text;
  statusMessage.classList.toggle('error', isError);
}

export function showCounter(seen, total) {
  counter.textContent = `Hai visto ${seen} notizie su ${total}`;
}

export function setButton(loading, visible) {
  loadMoreButton.disabled = loading;
  loadMoreButton.hidden = !visible;
}
