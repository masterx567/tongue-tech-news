// news per pagina
export const NEWS_PER_PAGE = 10;

// Gestisce gli ID e la paginazione
export class NewsManager {
  constructor(service) {
    this.service = service;
    this.ids = [];
    this.index = 0;
    // news non arrivate, da richiedere al prossimo caricamento
    this.failedIds = [];
  }

  // Scarica gli ID
  async loadIds() {
    this.ids = await this.service.getNewStoriesIds();
  }

  // Scarica le prossime news
  async loadNextNews() {
    // prima le news non arrivate la volta scorsa, poi le nuove
    const newIds = this.ids.slice(this.index, this.index + NEWS_PER_PAGE - this.failedIds.length);
    const nextIds = [...this.failedIds, ...newIds];

    const results = await Promise.allSettled(nextIds.map((id) => this.service.getStory(id)));
    const loaded = results.filter((result) => result.status === 'fulfilled').map((result) => result.value);

    // errore solo se non ne è arrivata nessuna
    if (nextIds.length > 0 && loaded.length === 0) {
      throw new Error('Nessuna news scaricata');
    }

    // l'indice avanza solo se il caricamento è riuscito
    this.index = this.index + newIds.length;
    this.failedIds = nextIds.filter((id, i) => results[i].status === 'rejected');

    // scarta le news cancellate o rimosse
    return loaded.filter((story) => story !== null && !story.deleted && !story.dead && story.title);
  }

  // Ci sono altre news?
  hasMoreNews() {
    return this.failedIds.length > 0 || this.index < this.ids.length;
  }
}
