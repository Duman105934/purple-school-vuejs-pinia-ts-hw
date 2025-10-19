<script lang="ts" setup>
import FeelingIconList from '@/components/side-bar/FeelingIconList.vue'
import { useProfileStore } from '@/stores/profile.store.ts'
import { onMounted } from 'vue'

const profileStore = useProfileStore()

onMounted(()=> {
  profileStore.getProfile()
})
</script>

<template>
  <div class="sidebar">
    <div class="sidebar-avatar">
      <img alt="Автар пользователя" src="../../../public/avatar.png" />
    </div>
    <div class="sidebar-title">
      <h1>Добро пожаловать, <strong>{{ profileStore.profile?.user.username }}</strong></h1>
      <span>Как вы сегодня себя чувствуете?</span>
    </div>
    <FeelingIconList class="sidebar-icons" />
  </div>
</template>

<style scoped>
.sidebar {
  display: flex;
  flex-direction: column;
  margin-left: 59px;
  min-width: 370px;
}

.sidebar-avatar {
  margin-bottom: 30px;
}

.sidebar-title h1 {
  font-size: 30px;
  font-weight: 500;
  color: #fff;
}

.sidebar-title {
  margin-bottom: 39px;
  font-size: 22px;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.7);
}
</style>
