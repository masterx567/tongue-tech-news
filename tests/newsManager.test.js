import { describe, test, expect, beforeEach } from 'vitest';
import { NewsManager } from '../js/newsManager.js';

// service finto
const fakeService = {
  getNewStoriesIds: async () => Array.from({ length: 25 }, (_, i) => i + 1),
  getStory: async (id) => {
    if (id === 3) return null;
    if (id === 4) return { id, dead: true, time: 0 };
    return { id, title: 'News ' + id, time: 0 };
  },
};

describe('NewsManager', () => {
  let manager;

  beforeEach(() => {
    manager = new NewsManager(fakeService);
  });

  test('carica le prime 10 news e scarta quelle cancellate o rimosse', async () => {
    const stories = await manager.loadNextNews();
    expect(stories.length).toBe(8);
    expect(stories[0].id).toBe(1);
  });

  test('Load more carica le 10 successive', async () => {
    await manager.loadNextNews();
    const stories = await manager.loadNextNews();
    expect(stories.map((s) => s.id)).toEqual([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]);
  });

  test('hasMoreNews diventa false alla fine della lista', async () => {
    await manager.loadNextNews();
    await manager.loadNextNews();
    expect(manager.hasMoreNews()).toBe(true);
    const lastStories = await manager.loadNextNews();
    expect(lastStories.length).toBe(5);
    expect(manager.hasMoreNews()).toBe(false);
  });

  describe('con la rete che non funziona', () => {
    // ID delle news che non si riescono a scaricare
    let brokenIds;

    beforeEach(async () => {
      brokenIds = [];
      manager = new NewsManager({
        ...fakeService,
        getStory: async (id) => {
          if (brokenIds.includes(id)) throw new Error('Rete assente');
          return fakeService.getStory(id);
        },
      });
      await manager.loadNextNews();
    });

    test('se falliscono tutte dà errore, e il tentativo successivo riparte dalle stesse news', async () => {
      brokenIds = [11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
      await expect(manager.loadNextNews()).rejects.toThrow();

      brokenIds = [];
      const stories = await manager.loadNextNews();
      expect(stories.map((s) => s.id)).toEqual([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]);
    });

    test('se ne fallisce una restituisce le altre, e la richiede al tentativo successivo', async () => {
      brokenIds = [15];
      const stories = await manager.loadNextNews();
      expect(stories.map((s) => s.id)).toEqual([11, 12, 13, 14, 16, 17, 18, 19, 20]);

      brokenIds = [];
      const nextStories = await manager.loadNextNews();
      expect(nextStories.map((s) => s.id)).toEqual([15, 21, 22, 23, 24, 25]);
      expect(manager.hasMoreNews()).toBe(false);
    });

    test('hasMoreNews resta true se manca ancora una news', async () => {
      await manager.loadNextNews();
      brokenIds = [25];
      await manager.loadNextNews();
      expect(manager.hasMoreNews()).toBe(true);
    });
  });

  test('hasMoreNews è true prima del primo caricamento', () => {
    expect(manager.hasMoreNews()).toBe(true);
  });

  test('conserva tutte le news scaricate', async () => {
    await manager.loadNextNews();
    await manager.loadNextNews();
    expect(manager.stories.length).toBe(18);
  });

  test('search senza parola restituisce tutto', async () => {
    await manager.loadNextNews();
    expect(manager.search('')).toHaveLength(8);
  });

  test('search ignora maiuscole e spazi', async () => {
    await manager.loadNextNews();
    expect(manager.search('  NEWS 7 ').map((s) => s.id)).toEqual([7]);
    expect(manager.search('zzz')).toHaveLength(0);
  });

  test('hasNoResults aspetta la fine del caricamento', async () => {
    await manager.loadNextNews();
    expect(manager.hasNoResults('zzz')).toBe(true);
    expect(manager.hasNoResults('news')).toBe(false);

    const loading = manager.loadNextNews();
    expect(manager.hasNoResults('zzz')).toBe(false);
    await loading;
    expect(manager.hasNoResults('zzz')).toBe(true);
  });
});
