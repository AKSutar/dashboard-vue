<template>
  <RouterLink class="card" :to="`/show/${show.id}`" :aria-label="`Open details for ${show.name}`">
    <img class="poster" :src="posterUrl" :alt="show.name" loading="lazy" />
    <div class="cardBody">
      <p class="cardTitle">{{ show.name }}</p>
      <div class="badges">
        <span class="pill">⭐ {{ ratingLabel }}</span>
        <span>{{ yearLabel }}</span>
      </div>
    </div>
  </RouterLink>
</template>

<script setup>

import { computed } from "vue";
import { ratingToNumber } from "../utils/showUtils";

const props = defineProps({
  /** @type {import('vue').PropType<{id:number,name:string,image?:{medium?:string},premiered?:string,rating?:{average:number|null}}>} */
  show: { type: Object, required: true },
});

const posterUrl = computed(() => {
  return props.show?.image?.medium || "https://via.placeholder.com/300x400?text=No+Image";
});

const ratingLabel = computed(() => {
  const n = ratingToNumber(props.show.rating);
  return n ? n.toFixed(1) : "N/A";
});

const yearLabel = computed(() => {
  const p = props.show?.premiered || "";
  return p ? p.slice(0, 4) : "";
});
</script>
