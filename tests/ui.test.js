// @vitest-environment jsdom
import { test, expect } from 'vitest';
import { createNewsElement } from '../js/ui.js';

test('la card è un link con titolo, fonte e data', () => {
  const li = createNewsElement({ id: 1, title: 'Ciao', url: 'https://www.example.com/', time: 0 });
  const link = li.querySelector('a');
  expect(link.href).toBe('https://www.example.com/');
  expect(link.querySelector('h2').textContent).toBe('Ciao');
  expect(link.querySelector('.news-source').textContent).toBe('example.com');
});

test('il titolo non viene interpretato come HTML', () => {
  const li = createNewsElement({ id: 1, title: '<b>test</b>', time: 0 });
  expect(li.querySelector('b')).toBeNull();
});
