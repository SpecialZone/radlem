<script setup>
import BandCard from "../components/BandCard.vue";
import bands from "../Band.js";
import card from "../components/Card.vue";
</script>

<template>
  <BandCard v-for="band in bands" :band="band" />
  <div class="card">
    <div class="desc">Plus more acts to be announced soon!</div>
  </div>
</template>
