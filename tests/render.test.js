// @vitest-environment jsdom
import { it, expect } from 'vitest';
import { createNewsItem } from '../js/ui/render.js';

it('renderizza titolo come testo, link e data', () => {
  const li = createNewsItem({ id: 1, title: '<b>x</b>', url: 'https://a.com/p', date: new Date(0) });
  const a = li.querySelector('a');
  expect(a.textContent).toBe('<b>x</b>');
  expect(li.querySelector('b')).toBeNull();
  expect(a.href).toBe('https://a.com/p');
  expect(li.querySelector('time').dateTime).toBe('1970-01-01T00:00:00.000Z');
});
