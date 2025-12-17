<template>
  <div>
    <div class="topbar">
      <div class="title">
        <h1>{{ show?.name || "Show" }}</h1>
        <p>
          <RouterLink to="/">← Back to dashboard</RouterLink>
        </p>
      </div>
    </div>

    <p v-if="store.error" class="error">{{ store.error }}</p>

    <div v-if="show" class="detailGrid">
      <div class="panel">
        <img class="detailPoster" :src="posterUrl" :alt="show.name" />
        <div class="kv">
          <div><b>Rating:</b> {{ ratingLabel }}</div>
          <div><b>Genres:</b> {{ (show.genres || []).join(", ") || "Other" }}</div>
          <div><b>Status:</b> {{ show.status || "—" }}</div>
          <div><b>Premiered:</b> {{ show.premiered || "—" }}</div>
          <div v-if="show.officialSite"><b>Official site:</b> <a :href="show.officialSite" target="_blank" rel="noreferrer">Open</a></div>
        </div>
      </div>

      <div class="panel">
        <h2 style="margin:0 0 8px;">Summary</h2>
        <p style="margin:0; color: var(--muted); line-height: 1.55;">
          {{ summaryText || "No summary provided." }}
        </p>
      </div>
    </div>

    <div v-else class="panel" style="margin-top: 16px;">
      Loading…
    </div>
  </div>
</template>

<script setup>

import { computed, onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import { useShowsStore } from "../stores/showsStore";
import { ratingToNumber, stripHtml } from "../utils/showUtils";

const store = useShowsStore();
const route = useRoute();

const show = ref(null);

onMounted(async () => {
  show.value = await store.ensureShow(route.params.id);
});

const posterUrl = computed(() => {
  return show.value?.image?.original || show.value?.image?.medium || "https://via.placeholder.com/600x800?text=No+Image";
});

const ratingLabel = computed(() => {
  const n = ratingToNumber(show.value?.rating);
  return n ? n.toFixed(1) : "N/A";
});

const summaryText = computed(() => {
  return stripHtml(show.value?.summary);
});
</script>
