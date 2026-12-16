import axios from 'axios';

const BASE_URL = 'https://hacker-news.firebaseio.com/v0';

// Chiamate alle API di Hacker News
export class HackerNewsService {
  // ID delle ultime news
  async getNewStoriesIds() {
    const response = await axios.get(`${BASE_URL}/newstories.json`);
    return response.data;
  }

  // Dettaglio di una news
  async getStory(id) {
    const response = await axios.get(`${BASE_URL}/item/${id}.json`);
    return response.data;
  }
}
