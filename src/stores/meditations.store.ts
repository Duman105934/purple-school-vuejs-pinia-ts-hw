import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { IMeditationsListResponse } from '@/interfaces/meditationCard.interface.ts'
import { API_ROUTES, http } from '@/api.ts'

export const useMeditationsListStore = defineStore('meditationList', () => {
  const meditationsList = ref<IMeditationsListResponse>({
    data: { meditations: [] },
    status: 'success',
  })

  async function getMeditationsList() {
    const { data } = await http.get<IMeditationsListResponse>(API_ROUTES.meditations)
    meditationsList.value = data
  }

  return { meditationsList, getMeditationsList }
})
