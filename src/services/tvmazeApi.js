const BASE_URL = "https://api.tvmaze.com";

/**
 * Safely fetch JSON and throw helpful errors.
 * @param {string} url
 * @param {AbortSignal=} signal
 * @returns {Promise<any>}
 */
async function fetchJson(url, signal) {
  const res = await fetch(url, { signal });

  if (!res.ok) {
    throw new Error(`Request failed (${res.status}) for ${url}`);
  }

  return res.json();
}

/**
 * Fetch a page of shows (TVMaze paginates with ?page=N).
 * @param {number} page
 * @param {AbortSignal=} signal
 * @returns {Promise<Array>}
 */
export function fetchShowsPage(page = 2, signal) {
  return fetchJson(`${BASE_URL}/shows?page=${page}`, signal);
}

/**
 * Fetch details for a single show.
 * @param {number|string} id
 * @param {AbortSignal=} signal
 * @returns {Promise<Object>}
 */
export function fetchShowById(id, signal) {
  return fetchJson(`${BASE_URL}/shows/${id}`, signal);
}
