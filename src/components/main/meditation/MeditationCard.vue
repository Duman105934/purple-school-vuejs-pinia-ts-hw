<script lang="ts" setup>
import ButtonIcon from '@/components/button/ButtonIcon.vue'
import IconStartMeditation from '@/components/icons/button/IconStartMeditation.vue'
import type { IMeditations } from '@/interfaces/meditationCard.interface.ts'

const props = defineProps<IMeditations>()
</script>

<template>
  <div class="meditation-card">
    <strong>{{props.title}}</strong>
    <span>{{props.description}}</span>
    <div class="meditation-card__bottom">
      <ButtonIcon>
        Начать
        <template #button-icon>
          <IconStartMeditation />
        </template>
      </ButtonIcon>
      <span>{{props.duration_min}} мин</span>
    </div>
  </div>
</template>

<style scoped>
.meditation-card {
  display: flex;
  flex-direction: column;
  width: 339px;
  height: 170px;
  padding: 22px 43px 23px 30px;
  color: var(--color-card-text);
  border-radius: 20px;
  background: #f7f3f0;
}

.meditation-card__bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 16px;
}
</style>
