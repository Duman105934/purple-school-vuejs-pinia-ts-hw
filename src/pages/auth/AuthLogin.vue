<script lang="ts" setup>
import ButtonText from '@/components/button/ButtonText.vue'
import InputString from '@/components/auth/InputString.vue'
import { ref, watch } from 'vue'
import { useAuthStore } from '@/stores/auth.store.ts'
import { useRouter } from 'vue-router'

const form = ref<{ username?: string; password?: string }>({})
const authStore = useAuthStore()
const router = useRouter()

watch(
  () => authStore.getToken,
  () => {
    if (authStore.getToken) {
      router.push({ name: 'meditation' })
    }
  },
)

function onSubmit(event: Event) {
  // После submit обновить страницу
  event.preventDefault()
  if (!form.value.username || !form.value.password) {
    return
  }
  authStore.login(form.value.username, form.value.password)
  // Сброс формы авторизации
  form.value = {}
}

function goSignup() {
  router.push({ name: 'signup' })
}
</script>

<template>
  <div class="login">
    <form class="login-form" @submit="onSubmit">
      <InputString v-model="form.username" placeholder="Имя пользователя" />
      <InputString v-model="form.password" placeholder="Пароль" type="password" />
      <ButtonText type="submit">Войти в приложение</ButtonText>
      <button @click="goSignup">У вас нет аккаунт?<br />Создать новый аккаунт</button>
    </form>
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
