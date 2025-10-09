<script lang="ts" setup></script>

<template>
  <div class="auth">
    <RouterView />
  </div>
</template>

<style scoped>
.auth {
  min-height: 100vh;
  background: url('/bg-img.png') center/cover no-repeat var(--color-background);
}
</style>
