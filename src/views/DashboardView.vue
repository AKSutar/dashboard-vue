<template>
  <div>
    <div class="topbar">
      <div class="topbarLeft">
        <div class="title">
          <h1>TV Dashboard</h1>
          <p>Browse shows grouped by genre and sorted by rating.</p>
        </div>
      </div>

      <div class="topbarRight">
        <div class="searchRow">
          <input class="input" type="search" placeholder="Search shows by name…" :value="rawInput" @input="onInput"
            aria-label="Search shows by name" />
        </div>
      </div>
    </div>

    <p v-if="store.error" class="error">{{ store.error }}</p>

    <GenreRow v-for="g in orderedGenres" :key="g" :title="g" :shows="showsByGenreSorted.get(g) || []" />
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useShowsStore } from "../stores/showsStore";
import { groupByGenre, normalizeQuery, sortByRatingThenName } from "../utils/showUtils";
import { useDebouncedCallback } from "../utils/showUtils";
import GenreRow from "../components/GenreRow.vue";

const store = useShowsStore();

const rawInput = ref("");
const query = ref("");

const setQueryDebounced = useDebouncedCallback((v) => {
  query.value = v;
}, 200);

function onInput(e) {
  const v = e.target.value;
  rawInput.value = v;
  setQueryDebounced(v);
}

async function loadMore() {
  const nextPage = store.loadedPages.size ? Math.max(...store.loadedPages) + 1 : 1;
  await store.loadPage(nextPage);
}

onMounted(async () => {
  if (!store.loadedPages.has(2)) await store.loadPage(2);
});

const filteredShows = computed(() => {
  const q = normalizeQuery(query.value);
  if (!q) return store.shows;
  return store.shows.filter((s) => (s.name || "").toLowerCase().includes(q));
});

const showsByGenreSorted = computed(() => {
  const grouped = groupByGenre(filteredShows.value);
  for (const [genre, list] of grouped.entries()) {
    grouped.set(genre, sortByRatingThenName(list));
  }
  return grouped;
});

const orderedGenres = computed(() => {
  const genres = Array.from(showsByGenreSorted.value.keys());
  // Keep UI stable: alphabetical order.
  return genres.sort((a, b) => a.localeCompare(b));
});
</script>
