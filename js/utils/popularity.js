// soglie per l'etichetta Popolare
const POPULAR_SCORE = 10;
const POPULAR_COMMENTS = 5;

// News popolare
export function isPopular(story) {
  return (story.score || 0) >= POPULAR_SCORE || (story.descendants || 0) >= POPULAR_COMMENTS;
}
