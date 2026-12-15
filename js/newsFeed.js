import { toNews } from './utils/format.js';

export const PAGE_SIZE = 10;

// Gestisce lo stato della paginazione: lista ID + indice della prossima pagina.
export function createNewsFeed(service, pageSize = PAGE_SIZE) {
  let ids = null;
  let cursor = 0;

  async function loadNext() {
    if (ids === null) ids = await service.getNewStoryIds();
    const pageIds = ids.slice(cursor, cursor + pageSize);
    cursor += pageIds.length;
    const items = await Promise.all(pageIds.map((id) => service.getItem(id)));
    // item eliminati o nulli vengono scartati
    return items.filter(Boolean).filter((i) => !i.deleted && !i.dead).map(toNews);
  }

  return {
    loadNext,
    hasMore: () => ids === null || cursor < ids.length,
  };
}
