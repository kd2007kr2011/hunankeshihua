import { defineStore } from 'pinia'

export const useYearStore = defineStore('yearStore', {
  state: () => ({
    year: 2023 as number
  }),
  actions: {
    setYear(y: number) {
      this.year = y
    }
  }
})
