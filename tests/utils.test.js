import { describe, test, expect } from 'vitest';
import { formatDate, timeAgo, isPopular, plural, filterStories, getDomain, getStoryLink, getStoryTitle } from '../js/utils.js';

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

test('isPopular: almeno 10 punti o 5 commenti', () => {
  expect(isPopular({ score: 12, descendants: 0 })).toBe(true);
  expect(isPopular({ score: 1, descendants: 6 })).toBe(true);
  expect(isPopular({ score: 3 })).toBe(false);
});

test('plural sceglie singolare o plurale', () => {
  expect(plural(1, 'punto', 'punti')).toBe('1 punto');
  expect(plural(0, 'punto', 'punti')).toBe('0 punti');
  expect(plural(5, 'commento', 'commenti')).toBe('5 commenti');
});

describe('filterStories', () => {
  const stories = [
    { id: 1, title: 'Show HN: la mia app', score: 2 },
    { id: 2, title: 'Ask HN: che libro leggere?', score: 30 },
    { id: 3, title: 'Nuovo chip di Apple', score: 50, descendants: 10 },
  ];

  test('"all" senza ricerca restituisce tutto', () => {
    expect(filterStories(stories, 'all', '')).toHaveLength(3);
  });

  test('filtra Popolari, Show HN e Ask HN', () => {
    expect(filterStories(stories, 'popular', '').map((s) => s.id)).toEqual([2, 3]);
    expect(filterStories(stories, 'show', '').map((s) => s.id)).toEqual([1]);
    expect(filterStories(stories, 'ask', '').map((s) => s.id)).toEqual([2]);
  });

  test('la ricerca ignora maiuscole e spazi', () => {
    expect(filterStories(stories, 'all', '  APPLE ').map((s) => s.id)).toEqual([3]);
    expect(filterStories(stories, 'show', 'apple')).toHaveLength(0);
  });
});
