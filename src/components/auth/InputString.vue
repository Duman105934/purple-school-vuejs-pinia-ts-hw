<script lang="ts" setup>
import InputLine from '@/components/auth/InputLine.vue'
import { useAttrs } from 'vue'

// Чтобы стандартные атрибуты не передавались
// в обертку input их нужно пробросить ниже
defineOptions({ inheritAttrs: false })
const attrs = useAttrs()

const data = defineModel<string>()
</script>

<template>
  <div class="input">
    <input v-model="data" class="input-form" v-bind="attrs" />
    <InputLine />
  </div>
</template>

<style scoped>
.input {
  display: flex;
  flex-direction: column;
  margin-bottom: 40px;
  gap: 10px;
}

.input-form {
  padding: 0;
  font-size: 18px;
  font-weight: 400;
  color: #bec2c2;
  border: none;
  outline: none;
  background: none;
}

.input-form::placeholder {
  color: #bec2c2;
  opacity: 1;
}
</style>
