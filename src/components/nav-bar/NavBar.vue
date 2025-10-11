<script lang="ts" setup>
import IconLogo from '@/components/icons/navbar/IconLogo.vue'
import NavMenu from '@/components/nav-bar/NavMenu.vue'
</script>

<template>
  <nav class="nav">
    <div class="logo">
      <IconLogo :height="86" :width="76" />
    </div>
    <NavMenu />
  </nav>
</template>

<style scoped>
.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 166px;
}
.logo {
  margin-left: 59px;
}
</style>
