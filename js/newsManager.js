// quante news carico ogni volta
export const NEWS_PER_PAGE = 10;

// Gestisce la lista degli ID e tiene il conto di quante news ho già caricato.
// Il service gli viene passato da fuori: nei test posso dargli un service finto.
export class NewsManager {
  constructor(service) {
    this.service = service;
    this.ids = []; // tutti gli ID delle ultime news
    this.index = 0; // da quale ID riparto al prossimo caricamento
  }

  // Scarica la lista degli ID (una sola volta, all'inizio)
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

  // Ci sono ancora ID da caricare?
  hasMoreNews() {
    return this.index < this.ids.length;
  }
}
