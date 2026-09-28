<script setup>
import Nav from "./components/Nav.vue";
import RLSocials from "./components/RLSocials.vue";
</script>

<template>
  <div class="rubik-op">
    <img src="./assets/RL-Logo.png" id="logo" />
    <RLSocials />
    <!-- <Nav /> -->
    <router-view />
  </div>
</template>
