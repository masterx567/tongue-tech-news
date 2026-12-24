import { test, expect } from 'vitest';
import { formatDate, timeAgo } from '../js/utils/date.js';

test('formatDate converte i secondi in data italiana', () => {
  // 5 gennaio 2024, 09:07
  const timestamp = new Date(2024, 0, 5, 9, 7).getTime() / 1000;
  expect(formatDate(timestamp)).toBe('05/01/2024, 09:07');
});

test('timeAgo restituisce testi leggibili', () => {
  const now = new Date(2024, 0, 5, 12, 0).getTime();
  const secondsAgo = (s) => now / 1000 - s;
  expect(timeAgo(secondsAgo(30), now)).toBe('adesso');
  expect(timeAgo(secondsAgo(5 * 60), now)).toBe('5 min fa');
  expect(timeAgo(secondsAgo(3600), now)).toBe('1 ora fa');
  expect(timeAgo(secondsAgo(3 * 3600), now)).toBe('3 ore fa');
  expect(timeAgo(secondsAgo(2 * 86400), now)).toBe('2 giorni fa');
});
