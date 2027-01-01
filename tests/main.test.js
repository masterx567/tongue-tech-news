// @vitest-environment jsdom
// (serve per avere il DOM nei test)
import { readFileSync } from 'node:fs';
import { beforeEach, test, expect, vi } from 'vitest';
import axios from 'axios';

// axios simulato: il resto dell'app è quello vero
vi.mock('axios');

const ERROR_TEXT = 'Errore nel caricamento delle news, riprova.';

// false = tutte le chiamate falliscono
let online;

const errorMessage = () => document.getElementById('status').textContent;
const cards = () => document.querySelectorAll('#news-list .news-card');
const searchMessage = () => document.getElementById('search-status').textContent;
const loadMoreButton = () => document.getElementById('load-more');

// Aspetta la fine del caricamento: il pulsante torna attivo
function waitForLoading() {
  return vi.waitFor(() => expect(loadMoreButton().disabled).toBe(false));
}

function writeInSearch(text) {
  const search = document.getElementById('search');
  search.value = text;
  search.dispatchEvent(new Event('input'));
}

// Apre index.html e avvia l'app da zero
async function startApp() {
  document.documentElement.innerHTML = readFileSync('index.html', 'utf8');
  vi.resetModules();
  await import('../js/main.js');
  await waitForLoading();
}

beforeEach(() => {
  online = true;
  // gli errori sono voluti: non servono in console
  vi.spyOn(console, 'error').mockImplementation(() => {});
  axios.get.mockImplementation(async (url) => {
    if (!online) throw new Error('Rete assente');
    if (url.endsWith('/newstories.json')) {
      return { data: Array.from({ length: 25 }, (_, i) => i + 1) };
    }
    const id = Number(url.match(/item\/(\d+)\.json/)[1]);
    return { data: { id, title: `News ${id}`, time: 0 } };
  });
});

test('la ricerca non cancella un errore al primo caricamento', async () => {
  online = false;
  await startApp();
  expect(errorMessage()).toBe(ERROR_TEXT);

  writeInSearch('news');
  expect(errorMessage()).toBe(ERROR_TEXT);
});

test('dopo "Carica altre notizie" un errore resta visibile fino al tentativo successivo', async () => {
  await startApp();
  online = false;
  loadMoreButton().click();
  await waitForLoading();
  expect(errorMessage()).toBe(ERROR_TEXT);

  writeInSearch('news 7');
  expect(cards()).toHaveLength(1);
  expect(errorMessage()).toBe(ERROR_TEXT);

  writeInSearch('zzz');
  expect(cards()).toHaveLength(0);
  expect(errorMessage()).toBe(ERROR_TEXT);
  expect(searchMessage()).toContain('Nessuna notizia trovata');

  writeInSearch('');
  expect(searchMessage()).toBe('');
  expect(errorMessage()).toBe(ERROR_TEXT);

  online = true;
  loadMoreButton().click();
  expect(errorMessage()).toBe('');
  await waitForLoading();
  expect(errorMessage()).toBe('');
  expect(cards()).toHaveLength(20);
});
