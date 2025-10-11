<script lang="ts" setup>
import router from '@/router'
import ButtonText from '@/components/button/ButtonText.vue'
import InputForm from '@/components/auth/InputForm.vue'

function goMain() {
  router.push({ name: 'main' })
}

function goLogin() {
  router.push({ name: 'login' })
}
</script>

<template>
  <div class="login">
    <InputForm placeholder="Электронная почта" type="email"/>
    <InputForm placeholder="Имя" />
    <InputForm placeholder="Пароль" />
    <ButtonText @click="goMain">Создать аккаунт</ButtonText>
    <button @click="goLogin">У вас уже есть аккаунт?<br />Авторизоваться</button>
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
