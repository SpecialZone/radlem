<template>
  <div class="card">
    <div class="band-name">{{ band.name }}</div>
    <div
      :style="{ backgroundImage: `url(${band.img})` }"
      class="band-img"
    ></div>
    <div class="desc">{{ band.desc }}</div>
    <div class="socials">
      <a
        v-if="band.fb !== null"
        :href="band.fb"
        target="_blank"
        rel="noopener noreferrer"
        ><i class="fab fa-facebook-f"></i
      ></a>
      <a
        v-if="band.ig !== null"
        :href="band.ig"
        target="_blank"
        rel="noopener noreferrer"
        ><i class="fab fa-instagram"></i
      ></a>
      <a
        v-if="band.bc !== null"
        :href="band.bc"
        target="_blank"
        rel="noopener noreferrer"
        ><i class="fab fa-bandcamp"></i
      ></a>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  band: {
    type: Object,
    required: true,
  },
});
</script>
