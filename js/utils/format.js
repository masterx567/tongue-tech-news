// Normalizza un item HN nel modello usato dalla UI.
export function toNews(item) {
  return {
    id: item.id,
    title: item.title || '(senza titolo)',
    // le "Ask HN" non hanno url: si linka la discussione
    url: item.url || `https://news.ycombinator.com/item?id=${item.id}`,
    date: new Date(item.time * 1000),
  };
}

export function formatDate(date, locale = 'it-IT') {
  return new Intl.DateTimeFormat(locale, {
    day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit',
  }).format(date);
}

export function getHostname(url) {
  try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return ''; }
}
