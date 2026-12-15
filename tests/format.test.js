import { describe, it, expect } from 'vitest';
import { toNews, formatDate, getHostname } from '../js/utils/format.js';

describe('toNews', () => {
  it('mappa titolo, url e data', () => {
    const n = toNews({ id: 1, title: 'Ciao', url: 'https://x.com/a', time: 1700000000 });
    expect(n).toEqual({ id: 1, title: 'Ciao', url: 'https://x.com/a', date: new Date(1700000000000) });
  });
  it('senza url usa la discussione HN', () => {
    expect(toNews({ id: 42, title: 'Ask', time: 0 }).url).toBe('https://news.ycombinator.com/item?id=42');
  });
  it('senza titolo usa un placeholder', () => {
    expect(toNews({ id: 1, time: 0 }).title).toBe('(senza titolo)');
  });
});

describe('formatDate / getHostname', () => {
  it('formatta in italiano', () => {
    expect(formatDate(new Date(2024, 0, 5, 9, 7))).toBe('05/01/2024, 09:07');
  });
  it('estrae hostname senza www', () => {
    expect(getHostname('https://www.github.com/x')).toBe('github.com');
    expect(getHostname('non-url')).toBe('');
  });
});
