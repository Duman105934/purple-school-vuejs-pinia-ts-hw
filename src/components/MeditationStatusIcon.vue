<script lang="ts" setup>
import type { Component } from 'vue'

const { icon, label } = defineProps<{
  icon: Component
  label: string
}>()
</script>

<template>
  <div>
    <div class="icon">
      <div class="icon-bg">
        <Component :is="icon" />
      </div>
      <span class="icon-label">{{ label }}<slot /></span>
    </div>
  </div>
</template>

<style scoped>
.icon {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.icon-bg {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 62px;
  height: 65px;
  margin-bottom: 5px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.9);
}
.icon-bg:hover {
  background: #69b09c;
}

.icon-label {
  font-size: 12px;
  color: var(--color-text);
}

.icon:hover {
  font-weight: 500;
}
</style>
