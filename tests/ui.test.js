// @vitest-environment jsdom
import { test, expect } from 'vitest';
import { createNewsElement } from '../js/ui.js';

test('createNewsElement crea titolo e link', () => {
  const li = createNewsElement({ id: 1, title: 'Ciao', url: 'https://example.com/', time: 0 });
  const link = li.querySelector('a');
  expect(link.textContent).toBe('Ciao');
  expect(link.href).toBe('https://example.com/');
});

test('il titolo non viene interpretato come HTML', () => {
  const li = createNewsElement({ id: 1, title: '<b>test</b>', time: 0 });
  expect(li.querySelector('b')).toBeNull();
});
