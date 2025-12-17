import { defineStore } from "pinia";
import { fetchShowById, fetchShowsPage } from "../services/tvmazeApi";

export const useShowsStore = defineStore("shows", {
  state: () => ({
    /** @type {Array<Object>} */
    shows: [],
    /** @type {Map<number, Object>} */
    showById: new Map(),
    loading: false,
    error: "",
    loadedPages: new Set()
  }),

  getters: {
    /**
     * Find show in cache.
     * @returns {(id:number|string)=>Object|null}
     */
    getShow: (state) => (id) => {
      const n = Number(id);
      return state.showById.get(n) || null;
    }
  },

  actions: {
    /**
     * Add/merge shows into store caches.
     * @param {Array<Object>} incoming
     */
    ingestShows(incoming) {
      for (const s of incoming) {
        const id = Number(s.id);
        if (!Number.isFinite(id)) continue;
        this.showById.set(id, s);
      }
      this.shows = Array.from(this.showById.values());
    },

    /**
     * Fetch one page, skip if already loaded.
     * @param {number} page
     */
    async loadPage(page = 2) {
      if (this.loadedPages.has(page)) return;

      const controller = new AbortController();
      this.loading = true;
      this.error = "";

      try {
        const data = await fetchShowsPage(page, controller.signal);
        this.ingestShows(data);
        this.loadedPages.add(page);
      } catch (e) {
        this.error = e instanceof Error ? e.message : "Unknown error";
      } finally {
        this.loading = false;
      }
    },

    /**
     * Fetch a single show if not in cache.
     * @param {number|string} id
     * @returns {Promise<Object|null>}
     */
    async ensureShow(id) {
      const existing = this.getShow(id);
      if (existing) return existing;

      const controller = new AbortController();
      this.loading = true;
      this.error = "";

      try {
        const s = await fetchShowById(id, controller.signal);
        this.ingestShows([s]);
        return s;
      } catch (e) {
        this.error = e instanceof Error ? e.message : "Unknown error";
        return null;
      } finally {
        this.loading = false;
      }
    }
  }
});
