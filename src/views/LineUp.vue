<script setup>
import BandCard from "../components/BandCard.vue";
import { mainstage, acousticstage } from "../Band.js";
import card from "../components/Card.vue";
</script>

<template>
  <div class="subheader">ON THE MAIN STAGE</div>
  <BandCard v-for="band in mainstage" :band="band" />
  <div class="subheader">ON THE ACOUSTIC STAGE</div>
  <BandCard v-for="band in acousticstage" :band="band" />
</template>
