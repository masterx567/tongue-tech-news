import { describe, test, expect, vi } from 'vitest';
import axios from 'axios';
import { HackerNewsService } from '../js/api/hackerNewsService.js';

// non voglio chiamare davvero internet nei test, quindi simulo axios
vi.mock('axios');

describe('HackerNewsService', () => {
  const service = new HackerNewsService();

  test('getNewStoriesIds chiama newstories.json', async () => {
    axios.get.mockResolvedValue({ data: [1, 2, 3] });
    const ids = await service.getNewStoriesIds();
    expect(axios.get).toHaveBeenCalledWith('https://hacker-news.firebaseio.com/v0/newstories.json');
    expect(ids).toEqual([1, 2, 3]);
  });

  test('getStory chiama item/{id}.json', async () => {
    axios.get.mockResolvedValue({ data: { id: 27933223, title: 'Test' } });
    const story = await service.getStory(27933223);
    expect(axios.get).toHaveBeenCalledWith('https://hacker-news.firebaseio.com/v0/item/27933223.json');
    expect(story.title).toBe('Test');
  });
});
