import { defineStore } from 'pinia'
import { ref } from 'vue'
import { API_ROUTES, client } from '@/api.ts'
import type { IApiEnvelope } from '@/interfaces/apiEnvelop.interface.ts'
import type { IRegistrationResponse } from '@/interfaces/profileResponse.interface.ts'

export const useProfileStore = defineStore('profile', () => {
  const profile = ref<IRegistrationResponse>()

  async function getProfile() {
    const { data } = await client().get<IApiEnvelope<IRegistrationResponse>>(API_ROUTES.profile)
    profile.value = data.data
  }

  return { profile, getProfile }
})
