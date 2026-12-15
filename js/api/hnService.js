// Service layer: isola le chiamate HTTP a Hacker News dalla UI.
// Il fetcher è iniettabile (Dependency Injection) per permettere i test senza rete.
export const BASE_URL = 'https://hacker-news.firebaseio.com/v0';

export function createHnService(fetcher = fetch) {
  async function getJson(path) {
    const res = await fetcher(`${BASE_URL}/${path}`);
    if (!res.ok) throw new Error(`HTTP ${res.status} su ${path}`);
    return res.json();
  }

  return {
    getNewStoryIds: () => getJson('newstories.json'),
    getItem: (id) => getJson(`item/${id}.json`),
  };
}
