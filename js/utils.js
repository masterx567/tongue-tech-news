import _ from 'lodash';

// Formatta la data
export function formatDate(timestamp) {
  const date = new Date(timestamp * 1000);
  return date.toLocaleString('it-IT', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

// Link della news
export function getStoryLink(story) {
  return _.get(story, 'url', `https://news.ycombinator.com/item?id=${story.id}`);
}

// Titolo della news
export function getStoryTitle(story) {
  return _.get(story, 'title', 'Senza titolo');
}

// Tempo trascorso
export function timeAgo(timestamp, now = Date.now()) {
  const seconds = Math.floor(now / 1000 - timestamp);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (minutes < 1) return 'adesso';
  if (minutes < 60) return `${minutes} min fa`;
  if (hours < 24) return `${plural(hours, 'ora', 'ore')} fa`;
  return `${plural(days, 'giorno', 'giorni')} fa`;
}

// Dominio del sito
export function getDomain(url) {
  try {
    return new URL(url).hostname.replace('www.', '');
  } catch {
    return '';
  }
}

// News popolare
export function isPopular(story) {
  return (story.score || 0) >= 10 || (story.descendants || 0) >= 5;
}

// Singolare o plurale
export function plural(n, singular, pluralWord) {
  return n === 1 ? `${n} ${singular}` : `${n} ${pluralWord}`;
}

// Ricerca nelle news
export function searchStories(stories, search) {
  const word = search.trim().toLowerCase();
  return stories.filter((story) => getStoryTitle(story).toLowerCase().includes(word));
}
