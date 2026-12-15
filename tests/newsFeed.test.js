import { describe, it, expect, vi } from 'vitest';
import { createNewsFeed } from '../js/newsFeed.js';

const ids = Array.from({ length: 25 }, (_, i) => i + 1);
const fakeService = () => ({
  getNewStoryIds: vi.fn(async () => ids),
  getItem: vi.fn(async (id) => (id === 3 ? null : { id, title: `T${id}`, time: 0 })),
});

describe('newsFeed', () => {
  it('carica 10 alla volta e chiede gli ID una sola volta', async () => {
    const s = fakeService();
    const feed = createNewsFeed(s);
    const p1 = await feed.loadNext();
    expect(s.getItem).toHaveBeenCalledTimes(10);
    expect(p1.map((n) => n.id)).not.toContain(3); // item null scartato
    const p2 = await feed.loadNext();
    expect(p2.map((n) => n.id)).toEqual([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]);
    expect(s.getNewStoryIds).toHaveBeenCalledTimes(1);
  });
  it('hasMore diventa false a fine lista', async () => {
    const feed = createNewsFeed(fakeService());
    await feed.loadNext(); await feed.loadNext();
    expect(feed.hasMore()).toBe(true);
    expect(await feed.loadNext()).toHaveLength(5);
    expect(feed.hasMore()).toBe(false);
  });
});
