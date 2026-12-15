import { formatDate, getHostname } from '../utils/format.js';

export function createNewsItem(news) {
  const li = document.createElement('li');
  li.className = 'news-item';

  const h2 = document.createElement('h2');
  const a = document.createElement('a');
  a.href = news.url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.textContent = news.title; // textContent: niente XSS da titoli esterni
  h2.append(a);

  const meta = document.createElement('div');
  meta.className = 'news-meta';
  const time = document.createElement('time');
  time.dateTime = news.date.toISOString();
  time.textContent = formatDate(news.date);
  const host = document.createElement('span');
  host.textContent = getHostname(news.url);
  meta.append(time, host);

  li.append(h2, meta);
  return li;
}

export function renderNews(listEl, newsList) {
  listEl.append(...newsList.map(createNewsItem));
}
