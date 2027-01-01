import { describe, test, expect, vi } from 'vitest';
import axios from 'axios';
import { HackerNewsService, REQUEST_TIMEOUT } from '../js/api/hackerNewsService.js';

// axios simulato
vi.mock('axios');

describe('HackerNewsService', () => {
  const service = new HackerNewsService();

  test('il tempo massimo di attesa è impostato', () => {
    // per axios 0 vuol dire aspettare per sempre
    expect(REQUEST_TIMEOUT).toBeGreaterThan(0);
  });

  test('getNewStoriesIds chiama newstories.json', async () => {
    axios.get.mockResolvedValue({ data: [1, 2, 3] });
    const ids = await service.getNewStoriesIds();
    expect(axios.get).toHaveBeenCalledWith('https://hacker-news.firebaseio.com/v0/newstories.json', { timeout: REQUEST_TIMEOUT });
    expect(ids).toEqual([1, 2, 3]);
  });

  test('getStory chiama item/{id}.json', async () => {
    axios.get.mockResolvedValue({ data: { id: 27933223, title: 'Test' } });
    const story = await service.getStory(27933223);
    expect(axios.get).toHaveBeenCalledWith('https://hacker-news.firebaseio.com/v0/item/27933223.json', { timeout: REQUEST_TIMEOUT });
    expect(story.title).toBe('Test');
  });
});
