<script lang="ts" setup>
const { color } = defineProps({
  color: String,
})
</script>

<template>
  <svg fill="none" height="98" viewBox="0 0 300 98" width="300" xmlns="http://www.w3.org/2000/svg">
    <path
      :fill="color"
      d="M65.2089 12C32.3155 -3.50001 15.0987 2.99998 0 7.49999L0 79.9177C3.71845 94.3835 11.5939 98 15.0987 98L284 98C296.122 93.8669 300 84.337 300 80.0317L300 12.5C279.961 2.16728 218.63 2.5 190.733 23C163.5 -2.5 83 -7.00002 65.2089 12Z"
    />
  </svg>
</template>
