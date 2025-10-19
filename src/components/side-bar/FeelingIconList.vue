<script lang="ts" setup>
import FeelingIcon from '@/components/side-bar/FeelingIcon.vue'
import { useFeelingStore } from '@/stores/feeling.store.ts'

const store = useFeelingStore()
function selectFeelingIcon(label: string, alias: string) {
  store.setActive(label, alias)
}
</script>

<template>
  <div class="icons">
    <FeelingIcon
      v-for="item in store.feelingList"
      :key="item.label"
      :icon="item.icon"
      :is-active="item.isActive"
      :label="item.label"
      @select="selectFeelingIcon(item.label, item.alias)"
    />
  </div>
</template>

<style scoped>
.icons {
  display: flex;
  gap: 25px;
}
</style>
