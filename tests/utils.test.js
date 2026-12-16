import { describe, test, expect } from 'vitest';
import { formatDate, timeAgo, isNew, getDomain, getStoryLink, getStoryTitle } from '../js/utils.js';

describe('utils', () => {
  test('formatDate converte i secondi in data italiana', () => {
    // 5 gennaio 2024 alle 09:07 ora locale
    const timestamp = new Date(2024, 0, 5, 9, 7).getTime() / 1000;
    expect(formatDate(timestamp)).toBe('05/01/2024, 09:07');
  });

  test('getStoryLink restituisce url se presente', () => {
    expect(getStoryLink({ id: 1, url: 'https://example.com' })).toBe('https://example.com');
  });

  test('getStoryLink senza url usa la pagina di Hacker News', () => {
    expect(getStoryLink({ id: 42 })).toBe('https://news.ycombinator.com/item?id=42');
  });

  test('getStoryTitle senza titolo', () => {
    expect(getStoryTitle({ id: 1 })).toBe('Senza titolo');
  });
});

describe('timeAgo e getDomain', () => {
  const now = new Date(2024, 0, 5, 12, 0).getTime();
  const secondsAgo = (s) => now / 1000 - s;

  test('timeAgo restituisce testi leggibili', () => {
    expect(timeAgo(secondsAgo(30), now)).toBe('adesso');
    expect(timeAgo(secondsAgo(5 * 60), now)).toBe('5 min fa');
    expect(timeAgo(secondsAgo(3600), now)).toBe('1 ora fa');
    expect(timeAgo(secondsAgo(3 * 3600), now)).toBe('3 ore fa');
    expect(timeAgo(secondsAgo(2 * 86400), now)).toBe('2 giorni fa');
  });

  test('getDomain toglie www e il percorso', () => {
    expect(getDomain('https://www.github.com/pagina')).toBe('github.com');
    expect(getDomain('non è un url')).toBe('');
  });
});

test('isNew: nuova se uscita da meno di un\'ora', () => {
  const now = Date.now();
  expect(isNew(now / 1000 - 30 * 60, now)).toBe(true);
  expect(isNew(now / 1000 - 2 * 3600, now)).toBe(false);
});
