// news per pagina
export const NEWS_PER_PAGE = 10;

// Gestisce gli ID e la paginazione
export class NewsManager {
  constructor(service) {
    this.service = service;
    this.ids = [];
    this.index = 0;
  }

  // Scarica gli ID
  async loadIds() {
    this.ids = await this.service.getNewStoriesIds();
  }

  // Scarica le prossime news
  async loadNextNews() {
    const nextIds = this.ids.slice(this.index, this.index + NEWS_PER_PAGE);
    const stories = await Promise.all(nextIds.map((id) => this.service.getStory(id)));

    // l'indice avanza solo se il caricamento è riuscito
    this.index = this.index + nextIds.length;

    // scarta le news cancellate o rimosse
    return stories.filter((story) => story !== null && !story.deleted && !story.dead && story.title);
  }

  // Ci sono altre news?
  hasMoreNews() {
    return this.index < this.ids.length;
  }
}
