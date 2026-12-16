import { describe, test, expect } from 'vitest';
import { formatDate, getStoryLink, getStoryTitle } from '../js/utils.js';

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
