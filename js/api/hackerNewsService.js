import axios from 'axios';

const BASE_URL = 'https://hacker-news.firebaseio.com/v0';

// Questa classe si occupa solo di parlare con le API di Hacker News.
// Così la parte grafica non deve sapere niente di URL e chiamate HTTP.
export class HackerNewsService {
  // Restituisce la lista degli ID delle ultime news (circa 500)
  async getNewStoriesIds() {
    const response = await axios.get(`${BASE_URL}/newstories.json`);
    return response.data;
  }

  // Restituisce il dettaglio di una singola news
  async getStory(id) {
    const response = await axios.get(`${BASE_URL}/item/${id}.json`);
    return response.data;
  }
}
