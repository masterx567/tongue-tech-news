// @vitest-environment jsdom
// (serve per avere il DOM nei test)
import { test, expect } from 'vitest';

// ui.js cerca questi elementi appena viene importato
document.body.innerHTML = '<ul id="news-list"></ul><ul id="skeleton-list"></ul>';
const { createNewsElement, renderNews, showSkeleton, removeSkeleton } = await import('../js/ui.js');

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

test('badge "Popolare" solo per le news con molti punti o commenti', () => {
  expect(createNewsElement(story).querySelector('.badge').textContent).toBe('Popolare');
  const quiet = { ...story, score: 1, descendants: 0 };
  expect(createNewsElement(quiet).querySelector('.badge')).toBeNull();
});

test('il titolo non viene interpretato come HTML', () => {
  const li = createNewsElement({ id: 1, title: '<b>test</b>', time: 0 });
  expect(li.querySelector('b')).toBeNull();
});

test('aggiornare le news non toglie le card di caricamento', () => {
  showSkeleton(3);
  renderNews([story]);
  expect(document.querySelectorAll('.skeleton')).toHaveLength(3);
  expect(document.querySelectorAll('#news-list li')).toHaveLength(1);

  removeSkeleton();
  expect(document.querySelectorAll('.skeleton')).toHaveLength(0);
  expect(document.querySelectorAll('#news-list li')).toHaveLength(1);
});
