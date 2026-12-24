import { test, expect } from 'vitest';
import { getDomain, getStoryLink } from '../js/utils/links.js';

test('getStoryLink restituisce url se presente', () => {
  expect(getStoryLink({ id: 1, url: 'https://example.com' })).toBe('https://example.com');
});

test('getStoryLink senza url usa la pagina di Hacker News', () => {
  expect(getStoryLink({ id: 42 })).toBe('https://news.ycombinator.com/item?id=42');
});

test('getDomain toglie www e il percorso', () => {
  expect(getDomain('https://www.github.com/pagina')).toBe('github.com');
  expect(getDomain('non è un url')).toBe('');
});
