<script lang="ts" setup></script>

<template>
  <button class="button">
    <span class="button-label"><slot /></span>
  </button>
</template>

<style scoped>
.button {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 321px;
  height: 61px;
  cursor: pointer;
  border-radius: 10px;
  background: #7C9A92;
  border: none;
}

.button:hover {
  background-color: #202728;
}

.button-label {
  color: #FFF;
  font-size: 25px;
  font-weight: 500;
}
</style>
