import { defineStore } from 'pinia'
export const useSelection = defineStore('selection', {
  state: () => ({ selected: [] }),
  actions: {
    toggle(id) {
      this.selected = this.selected.includes(id)
        ? this.selected.filter(item => item !== id)
        : [...this.selected, id]
    },
  },
})
