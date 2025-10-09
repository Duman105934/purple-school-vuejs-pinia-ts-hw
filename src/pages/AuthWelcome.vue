<script lang="ts" setup>
import ButtonText from '@/components/ButtonText.vue'
import router from '@/router'

function goLogin() {
  router.push({ name: 'login' })
}
</script>

<template>
  <div class="welcome">
    <h1>Добро пожаловать!</h1>
    <span>Медитируй и оставайся в фокусе, чтобы быть счастливым.</span>
    <ButtonText @click="goLogin">Войти в приложение</ButtonText>
  </div>
</template>

<style scoped>
.welcome {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
}

h1 {
  margin-top: 39px;
  font-size: 34px;
  font-weight: 700;
  text-align: center;
  color: #fff;
}

span {
  width: 317px;
  margin-bottom: 64px;
  font-size: 20px;
  font-weight: 500;
  text-align: center;
  color: #fff;
}
</style>
