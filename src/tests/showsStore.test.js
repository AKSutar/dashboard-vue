import { describe, expect, it, vi } from "vitest";
import { setActivePinia, createPinia } from "pinia";
import { useShowsStore } from "../stores/showsStore";
import * as api from "../services/tvmazeApi";

describe("showsStore", () => {
  it("loads a page and ingests shows", async () => {
    setActivePinia(createPinia());

    vi.spyOn(api, "fetchShowsPage").mockResolvedValue([
      { id: 500, name: "Mutant X", genres: ["Action"], rating: { average: 6.9 } },
      { id: 503, name: "The Lost Room", genres: ["Thriller"], rating: { average: 8 } },
    ]);

    const store = useShowsStore();
    await store.loadPage(1);

    expect(store.loadedPages.has(1)).toBe(true);
    expect(store.shows.length).toBe(2);
    expect(store.getShow(503)?.name).toBe("The Lost Room");
  });

  it("ensureShow fetches by id if missing", async () => {
    setActivePinia(createPinia());

    vi.spyOn(api, "fetchShowById").mockResolvedValue({
      id: 99,
      name: "Single",
      genres: ["Sports"],
      rating: { average: 6.5 },
    });

    const store = useShowsStore();
    const s = await store.ensureShow(99);

    expect(s?.id).toBe(99);
    expect(store.getShow(99)?.name).toBe("Single");
  });
});
