import { formatDate, timeAgo, getDomain, getStoryLink, getStoryTitle } from './utils.js';

const newsList = document.getElementById('news-list');
const statusMessage = document.getElementById('status');
const counter = document.getElementById('counter');
const loadMoreButton = document.getElementById('load-more');

// Crea il <li> di una news.
// Tutta la card è un link: così si può toccare ovunque, non solo sul titolo.
export function createNewsElement(story) {
  const li = document.createElement('li');

  const link = document.createElement('a');
  link.classList.add('news-card');
  link.href = getStoryLink(story);
  link.target = '_blank';

  const title = document.createElement('h2');
  title.textContent = getStoryTitle(story); // textContent e non innerHTML, per sicurezza

  // sotto al titolo, più piccoli: da dove viene la news e quando è uscita
  const meta = document.createElement('p');
  meta.classList.add('news-meta');

  const source = document.createElement('span');
  source.classList.add('news-source');
  source.textContent = getDomain(getStoryLink(story));

  const date = document.createElement('span');
  date.textContent = `${timeAgo(story.time)} · ${formatDate(story.time)}`;

  meta.appendChild(source);
  meta.appendChild(date);
  link.appendChild(title);
  link.appendChild(meta);
  li.appendChild(link);
  return li;
}

export function showNews(stories) {
  stories.forEach((story) => {
    newsList.appendChild(createNewsElement(story));
  });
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
