import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { IFeelingIcon } from '@/interfaces/feelingIcon.interface.ts'
import IconFeelingCalm from '@/components/icons/feeling/IconFeelingCalm.vue'
import IconFeelingRelax from '@/components/icons/feeling/IconFeelingRelax.vue'
import IconFeelingFocus from '@/components/icons/feeling/IconFeelingFocus.vue'
import IconFeelingAnxiety from '@/components/icons/feeling/IconFeelingAnxiety.vue'

export const useFeelingStore = defineStore('feeling', () => {
  const feelingList = ref<IFeelingIcon[]>([
    {
      icon: IconFeelingCalm,
      label: 'Спокойное',
      isActive: false,
    },
    {
      icon: IconFeelingRelax,
      label: 'Расслабленно',
      isActive: false,
    },
    {
      icon: IconFeelingFocus,
      label: 'Фокусировано',
      isActive: false,
    },
    {
      icon: IconFeelingAnxiety,
      label: 'Тревожно',
      isActive: false,
    },
  ])

  function setActive(label: string) {
    feelingList.value.forEach((item) => {
      item.isActive = item.label === label
    })
  }

  return { feelingList, setActive }
})
