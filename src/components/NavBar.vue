<script lang="ts" setup>
import IconLogo from '@/components/icons/navbar/IconLogo.vue'
import IconMeditation from '@/components/icons/navbar/IconMeditation.vue'
import IconStatistic from '@/components/icons/navbar/IconStatistic.vue'
import IconExit from '@/components/icons/navbar/IconExit.vue'
import { ref } from 'vue'

const current = ref('meditation')
function select(item: string) {
  current.value = item
}
</script>

<template>
  <nav class="nav">
    <div class="logo">
      <IconLogo :height="86" :width="76" />
    </div>

    <ul class="menu-list">
      <li
        :class="{ active: current === 'meditation' }"
        class="menu-list__item"
        @click="select('meditation')"
      >
        <IconMeditation />
        <a href="#" @click.prevent>Медитация</a>
      </li>

      <li class="menu-list__border"></li>

      <li
        :class="{ active: current === 'statistic' }"
        class="menu-list__item"
        @click="select('statistic')"
      >
        <IconStatistic />
        <a href="#" @click.prevent>Статистика</a>
      </li>

      <li class="menu-list__border"></li>

      <li :class="{ active: current === 'exit' }" class="menu-list__item" @click="select('exit')">
        <IconExit />
        <a href="#" @click.prevent>Статистика</a>
      </li>
    </ul>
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
.menu-list {
  display: flex;
}

.menu-list__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 209px;
  list-style: none;
  font-size: 22px;
  color: var(--color-text-transparent);
  cursor: pointer;
}

.menu-list__item a {
  text-decoration: none;
  color: inherit; /* inherit-заставляет наследовать цвет от родителя */
}

.menu-list__item.active {
  color: var(--color-text);
}

.menu-list__border {
  width: 3px;
  height: 92px;
  list-style: none;
  opacity: 0.5;
  border: 2px;
  background: #3a5051;
}
</style>
