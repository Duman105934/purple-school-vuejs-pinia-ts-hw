<script lang="ts" setup>
import SideBar from '@/components/side-bar/SideBar.vue'
import MeditationsList from '@/components/main/meditation/MeditationsList.vue'
</script>

<template>
  <div class="main">
    <SideBar />
    <MeditationsList/>
  </div>
</template>

<style scoped>

.main {
  display: flex;
  margin-top: 47px;
  gap: 100px;
}
</style>
