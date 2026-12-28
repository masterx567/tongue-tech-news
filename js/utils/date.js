import { plural } from './text.js';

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
