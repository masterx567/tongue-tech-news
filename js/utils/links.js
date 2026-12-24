import get from 'lodash/get';

// Link della discussione su Hacker News
export function getDiscussionLink(story) {
  return `https://news.ycombinator.com/item?id=${story.id}`;
}

// Link della news
export function getStoryLink(story) {
  return get(story, 'url', getDiscussionLink(story));
}

// Dominio del sito
export function getDomain(url) {
  try {
    return new URL(url).hostname.replace('www.', '');
  } catch {
    return '';
  }
}
