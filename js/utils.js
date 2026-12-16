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

// Trasforma la data in qualcosa di più facile da capire: "5 min fa", "2 ore fa"
export function timeAgo(timestamp, now = Date.now()) {
  const seconds = Math.floor(now / 1000 - timestamp);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (minutes < 1) return 'adesso';
  if (minutes < 60) return `${minutes} min fa`;
  if (hours < 24) return hours === 1 ? '1 ora fa' : `${hours} ore fa`;
  return days === 1 ? '1 giorno fa' : `${days} giorni fa`;
}

// Da "https://www.github.com/pagina" ricavo solo "github.com"
export function getDomain(url) {
  try {
    return new URL(url).hostname.replace('www.', '');
  } catch {
    return '';
  }
}

// Una news è "Nuova" se è uscita da meno di un'ora
export function isNew(timestamp, now = Date.now()) {
  return now / 1000 - timestamp < 3600;
}
