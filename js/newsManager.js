import { getStoryTitle } from './utils/text.js';

// news per pagina
export const NEWS_PER_PAGE = 10;

// Gestisce le news: ID, paginazione, elenco e ricerca
export class NewsManager {
  constructor(service) {
    this.service = service;
    this.ids = [];
    this.index = 0;
    // news non arrivate, da richiedere al prossimo caricamento
    this.failedIds = [];
    // news scaricate finora
    this.stories = [];
    this.isLoading = false;
  }

  // Scarica le prossime news e le aggiunge all'elenco
  async loadNextNews() {
    this.isLoading = true;
    try {
      // ID scaricati solo la prima volta
      if (this.ids.length === 0) {
        this.ids = await this.service.getNewStoriesIds();
      }
      const newStories = await this.loadPage();
      this.stories = this.stories.concat(newStories);
      return newStories;
    } finally {
      this.isLoading = false;
    }
  }

  // Scarica una pagina di news
  async loadPage() {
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

  // Cerca una parola nei titoli delle news scaricate
  search(text) {
    const word = text.trim().toLowerCase();
    return this.stories.filter((story) => getStoryTitle(story).toLowerCase().includes(word));
  }

  // La ricerca è senza risultati? Durante un caricamento non si può ancora dire
  hasNoResults(text) {
    return !this.isLoading && this.stories.length > 0 && this.search(text).length === 0;
  }

  // Ci sono altre news? Finché mancano gli ID sì: sono ancora tutte da caricare
  hasMoreNews() {
    return this.ids.length === 0 || this.failedIds.length > 0 || this.index < this.ids.length;
  }
}
