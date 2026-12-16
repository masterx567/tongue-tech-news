const NEWS_PER_PAGE = 10;

// Gestisce la lista degli ID e tiene il conto di quante news ho già caricato
export class NewsManager {
  constructor(service) {
    this.service = service;
    this.ids = [];
    this.index = 0;
  }

  async loadIds() {
    this.ids = await this.service.getNewStoriesIds();
  }

  // Prende i prossimi 10 ID e scarica i dettagli di ognuno
  async loadNextNews() {
    const nextIds = this.ids.slice(this.index, this.index + NEWS_PER_PAGE);
    this.index = this.index + NEWS_PER_PAGE;

    // faccio partire le 10 chiamate insieme invece di aspettarle una per una
    const stories = await Promise.all(nextIds.map((id) => this.service.getStory(id)));

    // alcune news sono cancellate (null) o rimosse dai moderatori (dead, senza titolo)
    return stories.filter((story) => story !== null && !story.deleted && !story.dead && story.title);
  }

  hasMoreNews() {
    return this.index < this.ids.length;
  }
}
