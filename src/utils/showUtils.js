/**
 * Convert rating object to a sortable number.
 * @param {{ average: number|null }|null|undefined} rating
 * @returns {number}
 */
export function ratingToNumber(rating) {
  return typeof rating?.average === "number" ? rating.average : 0;
}

/**
 * Sort shows by rating (desc) then name (asc).
 * @param {Array<{name: string, rating?: {average:number|null}}>} shows
 * @returns {Array}
 */
export function sortByRatingThenName(shows) {
  return [...shows].sort((a, b) => {
    const diff = ratingToNumber(b.rating) - ratingToNumber(a.rating);
    if (diff !== 0) return diff;
    return (a.name || "").localeCompare(b.name || "");
  });
}

/**
 * Group shows by genre.
 * A show with multiple genres appears in multiple groups.
 * @param {Array<{genres: string[]}>} shows
 * @returns {Map<string, Array>}
 */
export function groupByGenre(shows) {
  const map = new Map();
  for (const show of shows) {
    const genres = Array.isArray(show.genres) && show.genres.length ? show.genres : ["Other"];
    for (const genre of genres) {
      if (!map.has(genre)) map.set(genre, []);
      map.get(genre).push(show);
    }
  }
  return map;
}

/**
 * Normalize user search query for case-insensitive matching.
 * @param {string} q
 * @returns {string}
 */
export function normalizeQuery(q) {
  return (q || "").trim().toLowerCase();
}

/**
 * Strip basic HTML tags from TVMaze summary fields (they contain HTML).
 * @param {string|null|undefined} html
 * @returns {string}
 */
export function stripHtml(html) {
  return String(html || "")
    .replace(/<[^>]*>/g, "")
    .trim();
}

/**
 * Create a debounced callback.
 * @param {(value:any)=>void} callback
 * @param {number} delayMs
 * @returns {(value:any)=>void}
 */
export function useDebouncedCallback(callback, delayMs = 250) {
  let t = null;

  return (value) => {
    if (t) window.clearTimeout(t);
    t = window.setTimeout(() => callback(value), delayMs);
  };
}
