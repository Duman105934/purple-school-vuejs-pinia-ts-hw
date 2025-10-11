<script lang="ts" setup>
import router from '@/router'
import ButtonText from '@/components/button/ButtonText.vue'
import InputForm from '@/components/auth/InputForm.vue'

function goMain() {
  router.push({ name: 'main' })
}

function goSignup() {
  router.push({ name: 'signup' })
}
</script>

<template>
  <div class="login">
    <InputForm placeholder="Имя пользователя" />
    <InputForm placeholder="Пароль" />
    <ButtonText @click="goMain">Войти в приложение</ButtonText>
    <button @click="goSignup">У вас нет аккаунт?<br />Создать новый аккаунт</button>
  </div>
</template>

<style scoped>
.login {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
}

button {
  margin-top: 10px;
  color: #ffffff;
  cursor: pointer;
  border: none;
  background: none;
}
</style>
