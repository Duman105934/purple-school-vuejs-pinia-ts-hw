import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { IFeelingIcon, ISaveFeelingRequest } from '@/interfaces/feeling.interface.ts'
import IconFeelingCalm from '@/components/icons/feeling/IconFeelingCalm.vue'
import IconFeelingRelax from '@/components/icons/feeling/IconFeelingRelax.vue'
import IconFeelingFocus from '@/components/icons/feeling/IconFeelingFocus.vue'
import IconFeelingAnxiety from '@/components/icons/feeling/IconFeelingAnxiety.vue'
import { API_ROUTES, client } from '@/api.ts'

export const useFeelingStore = defineStore('feeling', () => {
  const feelingList = ref<IFeelingIcon[]>([
    {
      icon: IconFeelingCalm,
      label: 'Спокойное',
      isActive: false,
      alias: 'feeling_calm',
    },
    {
      icon: IconFeelingRelax,
      label: 'Расслабленно',
      isActive: false,
      alias: 'feeling_relax',
    },
    {
      icon: IconFeelingFocus,
      label: 'Фокусировано',
      isActive: false,
      alias: 'feeling_focus',
    },
    {
      icon: IconFeelingAnxiety,
      label: 'Тревожно',
      isActive: false,
      alias: 'feeling_anxiety',
    },
  ])

  function setActive(label: string, alias: string) {
    feelingList.value.forEach((item) => {
      item.isActive = item.label === label
    })
    saveFeeling(alias, 1)
  }

  async function saveFeeling(type: string, value: number) {
    await client().post<ISaveFeelingRequest>(API_ROUTES.statistic, {
      type,
      value,
    })
  }

  return { feelingList, setActive }
})
