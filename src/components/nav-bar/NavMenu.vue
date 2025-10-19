<script lang="ts" setup>
import IconMeditation from '@/components/icons/navbar/IconMeditation.vue'
import IconExit from '@/components/icons/navbar/IconExit.vue'
import IconStatistic from '@/components/icons/navbar/IconStatistic.vue'
import { useAuthStore } from '@/stores/auth.store.ts'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

function logout() {
  authStore.clearToken()
  router.push({ name: 'welcome' })
}
</script>

<template>
  <ul class="menu">
    <li class="menu-item">
      <RouterLink :to="{ name: 'meditation' }" active-class="active" class="menu-link">
        <IconMeditation />
        <span>Медитация</span>
      </RouterLink>
    </li>

    <li aria-hidden="true" class="menu-sep"></li>

    <li class="menu-item">
      <RouterLink :to="{ name: 'statistic' }" active-class="active" class="menu-link">
        <IconStatistic />
        <span>Статистика</span>
      </RouterLink>
    </li>

    <li aria-hidden="true" class="menu-sep"></li>

    <li class="menu-item">
      <div :active-class="{ active: 'active' }" class="menu-link" @click="logout">
        <IconExit />
        <span>Выход</span>
      </div>
    </li>
  </ul>
</template>

<style scoped>
.menu {
  display: flex;
  align-items: center;
}

.menu-item {
  list-style: none;
}

.menu-link {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 209px;
  font-size: 22px;
  text-decoration: none;
  color: var(--color-text-transparent);
  cursor: pointer;
}

.menu-link.active {
  color: var(--color-text);
}

.menu-sep {
  width: 3px;
  height: 92px;
  list-style: none;
  opacity: 0.5;
  border: 2px;
  background: #3a5051;
}
</style>
