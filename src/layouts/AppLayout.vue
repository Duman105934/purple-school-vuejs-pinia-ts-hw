<script lang="ts" setup>
import SideBar from '@/components/side-bar/SideBar.vue'
import NavBar from '@/components/nav-bar/NavBar.vue'
</script>

<template>
  <div class="app">
    <NavBar />
    <main class="main">
      <SideBar />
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
  gap: 100px;
}
</style>
