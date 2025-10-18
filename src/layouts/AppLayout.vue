<script lang="ts" setup>
import NavBar from '@/components/nav-bar/NavBar.vue'
</script>

<template>
  <div class="app">
    <NavBar />
    <main>
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
}
</style>
