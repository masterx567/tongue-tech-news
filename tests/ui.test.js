// @vitest-environment jsdom
import { test, expect } from 'vitest';
import { createNewsElement } from '../js/ui.js';

const story = { id: 7, title: 'Ciao', url: 'https://www.example.com/', time: 0, score: 128, descendants: 42, by: 'mario' };

test('la card ha titolo con link, fonte, punti, commenti e autore', () => {
  const li = createNewsElement(story);
  const titleLink = li.querySelector('.news-title a');
  expect(titleLink.textContent).toBe('Ciao');
  expect(titleLink.href).toBe('https://www.example.com/');
  expect(li.querySelector('.news-source').textContent).toBe('example.com');
  expect(li.textContent).toContain('▲ 128 punti');
  expect(li.textContent).toContain('di mario');
});

test('il link ai commenti porta alla discussione su Hacker News', () => {
  const comments = createNewsElement(story).querySelector('.news-comments');
  expect(comments.href).toBe('https://news.ycombinator.com/item?id=7');
  expect(comments.textContent).toBe('💬 42 commenti');
});

test('badge "Nuova" solo per le news recenti', () => {
  const recent = { ...story, time: Date.now() / 1000 - 60 };
  expect(createNewsElement(recent).querySelector('.badge')).not.toBeNull();
  expect(createNewsElement(story).querySelector('.badge')).toBeNull();
});

test('il titolo non viene interpretato come HTML', () => {
  const li = createNewsElement({ id: 1, title: '<b>test</b>', time: 0 });
  expect(li.querySelector('b')).toBeNull();
});
