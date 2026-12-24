// News popolare
export function isPopular(story) {
  return (story.score || 0) >= 10 || (story.descendants || 0) >= 5;
}
