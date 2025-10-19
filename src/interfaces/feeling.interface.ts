import type { Component } from 'vue'

export interface IFeelingIcon {
  icon: Component
  label: string
  isActive?: boolean
  alias?: string
}

export interface ISaveFeelingRequest {
  type: string
  value: number
}
