// @vitest-environment jsdom
// (serve per avere il DOM nei test)
import { readFileSync } from 'node:fs';
import { beforeEach, test, expect, vi } from 'vitest';
import axios from 'axios';

// axios simulato: il resto dell'app è quello vero
vi.mock('axios');

const ERROR_TEXT = 'Errore nel caricamento delle news, riprova.';

// la rete funziona?
let online;

const errorMessage = () => document.getElementById('status').textContent;
const cards = () => document.querySelectorAll('#news-list .news-card');
const searchMessage = () => document.getElementById('search-status').textContent;
const loadMoreButton = () => document.getElementById('load-more');

// Aspetta la fine del caricamento: il pulsante torna attivo
function waitForLoading() {
  return vi.waitFor(() => expect(loadMoreButton().disabled).toBe(false));
}

async function clickLoadMore() {
  loadMoreButton().click();
  await waitForLoading();
}

function writeInSearch(text) {
  const search = document.getElementById('search');
  search.value = text;
  search.dispatchEvent(new Event('input'));
}

// Avvia l'app da zero nella pagina vera
async function startApp() {
  document.documentElement.innerHTML = readFileSync('index.html', 'utf8');
  vi.resetModules();
  await import('../js/main.js');
  await waitForLoading();
}

beforeEach(() => {
  online = true;
  // l'app scrive gli errori in console: qui sono previsti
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

test('se il primo caricamento fallisce, la ricerca non cancella l\'errore', async () => {
  online = false;
  await startApp();
  expect(errorMessage()).toBe(ERROR_TEXT);

  writeInSearch('news');
  expect(errorMessage()).toBe(ERROR_TEXT);
});

test('se fallisce "Carica altre notizie", la ricerca filtra ma l\'errore resta fino al tentativo successivo', async () => {
  await startApp();
  online = false;
  await clickLoadMore();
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
