<script lang="ts" setup>
import IconLogo from '@/components/nav-bar/IconLogo.vue'
</script>

<template>
  <div class="auth">
    <div class="content">
      <IconLogo class="icon-logo" />
      <RouterView />
    </div>
  </div>
</template>

<style scoped>
.auth {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
}

.auth::before {
  position: fixed;
  z-index: -1;
  content: '';
  background: url('/bg-img.png') center / cover no-repeat var(--color-background);
  inset: 0;
}

.icon-logo {
  margin-bottom: 59px;
}

.content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-top: 154px;
}
</style>
