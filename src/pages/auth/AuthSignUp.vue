<script lang="ts" setup>
import ButtonText from '@/components/button/ButtonText.vue'
import InputString from '@/components/auth/InputString.vue'
import { ref, watch } from 'vue'
import { useAuthStore } from '@/stores/auth.store.ts'
import { useRouter } from 'vue-router'

const form = ref<{ username?: string; email?: string; password?: string }>({})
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
  event.preventDefault()
  if (!form.value.email || !form.value.username || !form.value.password) {
    return
  }
  authStore.registration(form.value.email, form.value.username, form.value.password,)
  form.value = {}
}

function goLogin() {
  router.push({ name: 'login' })
}
</script>

<template>
  <div class="register">
    <form class="register-form" @submit="onSubmit">
      <InputString v-model="form.email" placeholder="Электронная почта" type="email" />
      <InputString v-model="form.username" placeholder="Имя" />
      <InputString v-model="form.password" placeholder="Пароль" type="password" />
      <ButtonText type="submit">Создать аккаунт</ButtonText>
      <button @click="goLogin">У вас уже есть аккаунт?<br />Авторизоваться</button>
    </form>
  </div>
</template>

<style scoped>
.register {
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
