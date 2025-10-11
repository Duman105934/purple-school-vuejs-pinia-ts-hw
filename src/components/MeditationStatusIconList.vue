<script lang="ts" setup>
import IconCalmly from '@/components/icons/status/IconCalmly.vue'
import IconAlarming from '@/components/icons/status/IconAlarming.vue'
import IconRelaxed from '@/components/icons/status/IconRelaxed.vue'
import IconFocused from '@/components/icons/status/IconFocused.vue'
import MeditationStatusIcon from '@/components/MeditationStatusIcon.vue'


</script>

<template>

  <ul >
    <li ></li >
  </ul >


  <div class="icons">
    <MeditationStatusIcon :icon="IconCalmly" label="Спокойное" />
    <MeditationStatusIcon :icon="IconRelaxed" label="Расслабленно" />
    <MeditationStatusIcon :icon="IconFocused" label="Фокусировано" />
    <MeditationStatusIcon :icon="IconAlarming" label="Тревожно" />
  </div>
</template>

<style scoped>
.icons {
  display: flex;
  gap: 25px;
}
</style>
