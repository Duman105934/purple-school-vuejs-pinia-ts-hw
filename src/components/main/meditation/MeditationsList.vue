<script lang="ts" setup>
import MeditationCard from '@/components/main/meditation/MeditationCard.vue'
import { useMeditationsListStore } from '@/stores/meditations.store.ts'
import { onMounted } from 'vue'

const store = useMeditationsListStore()

onMounted(() => {
  store.getMeditationsList()
})
</script>

<template>
  <div class="meditation-cards">
    <MeditationCard
      v-for="item in store.meditationsList.data.meditations"
      :id="item.id"
      :key="item.id"
      :description="item.description"
      :duration_min="item.duration_min"
      :title="item.title"
    />
  </div>
</template>

<style scoped>
.meditation-cards {
  display: grid;
  width: 700px;
  height: 364px;
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: repeat(2, 1fr);
  grid-column-gap: 22px;
  grid-row-gap: 24px;
}
</style>
