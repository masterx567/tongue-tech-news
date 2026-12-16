import _ from 'lodash';

// L'API restituisce la data in secondi, JavaScript la vuole in millisecondi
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

// Le news tipo "Ask HN" non hanno un url, quindi linko la pagina su Hacker News
export function getStoryLink(story) {
  return _.get(story, 'url', `https://news.ycombinator.com/item?id=${story.id}`);
}

export function getStoryTitle(story) {
  return _.get(story, 'title', 'Senza titolo');
}
