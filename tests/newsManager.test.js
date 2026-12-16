import { describe, test, expect, beforeEach } from 'vitest';
import { NewsManager } from '../js/newsManager.js';

// service finto: 25 ID, la news 3 è cancellata (null) e la 4 è stata rimossa
const fakeService = {
  getNewStoriesIds: async () => Array.from({ length: 25 }, (_, i) => i + 1),
  getStory: async (id) => {
    if (id === 3) return null;
    if (id === 4) return { id, dead: true, time: 0 }; // rimossa dai moderatori, senza titolo
    return { id, title: 'News ' + id, time: 0 };
  },
};

describe('NewsManager', () => {
  let manager;

  beforeEach(async () => {
    manager = new NewsManager(fakeService);
    await manager.loadIds();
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
});
