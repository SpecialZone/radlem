<script setup>
import BandCard from "../components/BandCard.vue";
import bands from "../Band.js";
</script>

<template>
  <BandCard v-for="band in bands" :band="band" />
</template>
