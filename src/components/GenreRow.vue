<template>
  <section class="genreSection">
    <div class="genreHeader">
      <h2>{{ title }}</h2>
      <span>{{ shows.length }} shows</span>
    </div>

    <div class="row" role="list" :aria-label="`${title} shows`">
      <ShowCard v-for="s in shows" :key="s.id" :show="s" />
    </div>
  </section>
</template>

<script setup>

import ShowCard from "./ShowCard.vue";

defineProps({
  title: { type: String, required: true },
  shows: { type: Array, required: true }
});
</script>
