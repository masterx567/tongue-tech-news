import axios from 'axios';

const BASE_URL = 'https://hacker-news.firebaseio.com/v0';

// attesa massima di una chiamata, in millisecondi
export const REQUEST_TIMEOUT = 10000;

// Chiamate alle API di Hacker News
export class HackerNewsService {
  // ID delle ultime news
  async getNewStoriesIds() {
    const response = await axios.get(`${BASE_URL}/newstories.json`, { timeout: REQUEST_TIMEOUT });
    return response.data;
  }

  // Dettaglio di una news
  async getStory(id) {
    const response = await axios.get(`${BASE_URL}/item/${id}.json`, { timeout: REQUEST_TIMEOUT });
    return response.data;
  }
}
