import { test, expect } from 'vitest';
import { isPopular } from '../js/utils/popularity.js';

test('isPopular: almeno 10 punti o 5 commenti', () => {
  expect(isPopular({ score: 12, descendants: 0 })).toBe(true);
  expect(isPopular({ score: 1, descendants: 6 })).toBe(true);
  expect(isPopular({ score: 3 })).toBe(false);
});
