import { formatDate, getStoryLink, getStoryTitle } from './utils.js';

const newsList = document.getElementById('news-list');
const statusMessage = document.getElementById('status');
const loadMoreButton = document.getElementById('load-more');

// Crea il <li> di una news con titolo, link e data
export function createNewsElement(story) {
  const li = document.createElement('li');
  li.classList.add('news-item');

  const title = document.createElement('h2');
  const link = document.createElement('a');
  link.href = getStoryLink(story);
  link.target = '_blank';
  link.textContent = getStoryTitle(story); // textContent e non innerHTML, per sicurezza
  title.appendChild(link);

  const date = document.createElement('p');
  date.classList.add('news-meta');
  date.textContent = formatDate(story.time);

  li.appendChild(title);
  li.appendChild(date);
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

export function setButton(loading, visible) {
  loadMoreButton.disabled = loading;
  loadMoreButton.hidden = !visible;
}
