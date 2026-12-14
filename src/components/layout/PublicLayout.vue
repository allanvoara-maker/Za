<script setup lang="ts">
import { RouterView } from 'vue-router'
import TopBar from './TopBar.vue'
import NavBar from './NavBar.vue'
import Footer from './Footer.vue'
</script>

<template>
  <div class="public-layout">
    <TopBar />
    <NavBar />

    <main class="public-main">
      <RouterView />
    </main>

    <Footer />
  </div>
</template>

<style scoped>
.public-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: #f8fafc;
}

.public-main {
  flex-grow: 1;
}
</style>
