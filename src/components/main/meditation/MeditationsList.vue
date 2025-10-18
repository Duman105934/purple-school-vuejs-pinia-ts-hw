<script lang="ts" setup>
import MeditationCard from '@/components/main/meditation/MeditationCard.vue'
import { useMeditationsListStore } from '@/stores/meditations.store.ts'
import { onMounted } from 'vue'
import SideBar from '@/components/side-bar/SideBar.vue'

const store = useMeditationsListStore()

onMounted(() => {
  store.getMeditationsList()
})
</script>

<template>
  <div class="meditation-cards">
    <MeditationCard
      v-for="item in store.meditationsList.data.meditations"
      :key="item.id"
      :id="item.id"
      :title="item.title"
      :description="item.description"
      :duration_min="item.duration_min"
    />
  </div>
</template>

<style scoped>
.meditation-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: repeat(2, 1fr);
  grid-column-gap: 22px;
  grid-row-gap: 24px;
  width: 700px;
  height: 364px;
}
</style>
