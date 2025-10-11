<script lang="ts" setup>
import NavBar from '@/components/nav-bar/NavBar.vue'
</script>

<template>
  <div class="app">
    <NavBar />
    <main class="main">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
}
.main {
  display: flex;
  margin-top: 47px;
  gap: 100px;
}
</style>
