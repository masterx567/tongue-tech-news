import { describe, it, expect, vi } from 'vitest';
import { createHnService, BASE_URL } from '../js/api/hnService.js';

const ok = (data) => Promise.resolve({ ok: true, json: () => Promise.resolve(data) });

describe('hnService', () => {
  it('chiama gli endpoint corretti', async () => {
    const fetcher = vi.fn(() => ok([1, 2]));
    const s = createHnService(fetcher);
    expect(await s.getNewStoryIds()).toEqual([1, 2]);
    await s.getItem(27933223);
    expect(fetcher).toHaveBeenNthCalledWith(1, `${BASE_URL}/newstories.json`);
    expect(fetcher).toHaveBeenNthCalledWith(2, `${BASE_URL}/item/27933223.json`);
  });
  it('lancia errore su risposta non ok', async () => {
    const s = createHnService(() => Promise.resolve({ ok: false, status: 500 }));
    await expect(s.getNewStoryIds()).rejects.toThrow('HTTP 500');
  });
});
