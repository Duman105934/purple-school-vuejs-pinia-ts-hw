import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { API_ROUTES, http } from '@/api.ts'
import type { IStatCardStyle, IStatsDataResponse } from '@/interfaces/stats.interface.ts'
import { bearer_token } from '../router/bearer_token.ts'

export const useStatisticStore = defineStore('statistic', () => {
  const statCardStyle = ref<IStatCardStyle[]>([
    {
      alias: 'total_minutes',
      bgColor: '#69B09C',
      cloudColor: '#2B5B54',
      label: 'Минут медитации',
    },
    {
      alias: 'total_calm',
      bgColor: '#69B069',
      cloudColor: '#2B5B33',
      label: 'Спокойных дней',
    },
    {
      alias: 'total_relax',
      bgColor: '#69A1B0',
      cloudColor: '#2B505B',
      label: 'Расслабленных дней',
    },
    {
      alias: 'total_focus',
      bgColor: '#9CB069',
      cloudColor: '#595B2B',
      label: 'Фокусированных дней',
    },
    {
      alias: 'total_anxiety',
      bgColor: '#B0696A',
      cloudColor: '#5B2B2C',
      label: 'Тревожных дней',
    },
  ])
  const statsDataResponse = ref<IStatsDataResponse>({
    data: {
      stats: [],
      summary: {
        total_minutes: 0,
        total_calm: 0,
        total_focus: 0,
        total_relax: 0,
        total_anxiety: 0,
      },
    },
    status: 'success',
  })

  async function getStatsData() {
    const { data } = await http.get<IStatsDataResponse>(API_ROUTES.statistic, {
      headers: {
        Authorization: `Bearer ${bearer_token}`,
      },
    })
    statsDataResponse.value = data
  }

  const statsData = computed(() => {
    const summary = statsDataResponse.value.data.summary
    const styles = statCardStyle.value

    if (!summary || !styles) return []

    return styles.map((item) => ({
      ...item,
      value: summary[item.alias as keyof typeof summary] ?? 0,
    }))
  })

  return { statsData, getStatsData }
})
