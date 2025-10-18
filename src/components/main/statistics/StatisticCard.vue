<script lang="ts" setup>
import IconStatCloud from '@/components/icons/other/IconStatCloud.vue'

const { count, label, cloudColor, bgColor } = defineProps({
  count: Number,
  label: String,
  cloudColor: String,
  bgColor: String,
})
</script>

<template>
  <div class="card" :style="{background: bgColor}">
    <div class="card-stat">{{ count }}</div>
    <div class="feeling">
      <span class="feeling-label">{{ label }}</span>
      <IconStatCloud :color="cloudColor" class="card-icon" />
    </div>
  </div>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  width: 300px;
  height: 200px;
  padding: 0;
  border: none;
  border-radius: 20px;
}

.card-stat {
  margin: 8px 23px 0 0;
  font-size: 80px;
  font-weight: 700;
  text-align: right;
  color: #fff;
}

.feeling {
  position: relative;
  display: flex;
}

.feeling-label {
  position: absolute;
  bottom: 27px;
  left: 19px;
  font-size: 18px;
  font-weight: 500;
  color: #fff;
}

.card-icon {
  width: 300px;
  height: 98px;
}
</style>
