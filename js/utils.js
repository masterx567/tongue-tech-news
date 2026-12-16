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

// Se manca il titolo ne metto uno di riserva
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
  if (hours < 24) return `${plural(hours, 'ora', 'ore')} fa`;
  return `${plural(days, 'giorno', 'giorni')} fa`;
}

// Da "https://www.github.com/pagina" ricavo solo "github.com"
export function getDomain(url) {
  // se l'url non è valido new URL dà errore, quindi restituisco una stringa vuota
  try {
    return new URL(url).hostname.replace('www.', '');
  } catch {
    return '';
  }
}

// Una news è "Popolare" se ha almeno 10 punti o 5 commenti
export function isPopular(story) {
  return (story.score || 0) >= 10 || (story.descendants || 0) >= 5;
}

// "1 punto" ma "2 punti": scelgo singolare o plurale
export function plural(n, singular, pluralWord) {
  return n === 1 ? `${n} ${singular}` : `${n} ${pluralWord}`;
}

// Tiene solo le news già caricate che contengono la parola cercata
export function searchStories(stories, search) {
  const word = search.trim().toLowerCase();
  return stories.filter((story) => getStoryTitle(story).toLowerCase().includes(word));
}
