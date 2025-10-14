<script lang="ts" setup>
</script >

<template>
  <button class="button">
    <slot />
  </button>
</template>

<style scoped>
.button{
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background: none;
  border: none;
}


</style>
