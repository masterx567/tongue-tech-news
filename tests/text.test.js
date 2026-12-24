import { test, expect } from 'vitest';
import { getStoryTitle, plural } from '../js/utils/text.js';

test('getStoryTitle senza titolo', () => {
  expect(getStoryTitle({ id: 1 })).toBe('Senza titolo');
});

test('plural sceglie singolare o plurale', () => {
  expect(plural(1, 'punto', 'punti')).toBe('1 punto');
  expect(plural(0, 'punto', 'punti')).toBe('0 punti');
  expect(plural(5, 'commento', 'commenti')).toBe('5 commenti');
});
