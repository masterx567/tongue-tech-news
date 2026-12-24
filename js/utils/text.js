import get from 'lodash/get';

// Titolo della news
export function getStoryTitle(story) {
  return get(story, 'title', 'Senza titolo');
}

// Singolare o plurale
export function plural(n, singular, pluralWord) {
  return n === 1 ? `${n} ${singular}` : `${n} ${pluralWord}`;
}
