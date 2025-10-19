import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { IMeditationsListResponse } from '@/interfaces/meditationCard.interface.ts'
import { API_ROUTES, client } from '@/api.ts'
import type { IPlayer } from '@/interfaces/player.interface.ts'

export const useMeditationsListStore = defineStore('meditationList', () => {
  const playerStatus = ref<IPlayer>({ status: 'play' })

  const meditationsList = ref<IMeditationsListResponse>({
    data: { meditations: [] },
    status: 'success',
  })

  async function getMeditationsList() {
    const { data } = await client().get<IMeditationsListResponse>(API_ROUTES.meditations)
    meditationsList.value = data
  }

  function setPlayerStatus(status: IPlayer) {
    playerStatus.value = status
  }

  return { meditationsList, playerStatus, getMeditationsList, setPlayerStatus }
})
