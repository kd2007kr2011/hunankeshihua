import { defineStore } from 'pinia'

export const useCityStore = defineStore('city', {
  state: () => ({
    // ✅ 默认选中“长沙市”
    selectedCity: '长沙市' as string | null
  }),
  actions: {
    setCity(name: string) {
      this.selectedCity = name
    }
  }
})
