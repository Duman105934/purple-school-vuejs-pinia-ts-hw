<script lang="ts" setup>
import StatisticCard from '@/components/main/statistics/StatisticCard.vue'
import { useStatisticStore } from '@/stores/statistic.store.ts'
import { onMounted } from 'vue'

const store = useStatisticStore()

onMounted(() => {
  store.getStatsData()
})
</script>

<template>
  <div class="stats">
    <StatisticCard
      v-for="item in store.statsData"
      :key="item.alias"
      :bg-color="item.bgColor"
      :cloud-Color="item.cloudColor"
      :count="item.value"
      :label="item.label"
    />
  </div>
</template>

<style scoped>
.stats {
  display: flex;
  flex-wrap: wrap;
  margin-left: 174px;
  gap: 48px;
}
</style>
