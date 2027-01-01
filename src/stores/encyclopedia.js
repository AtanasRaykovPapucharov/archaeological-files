import { defineStore } from 'pinia'
import { articles, articleMap, sections } from 'src/data/encyclopedia'
import { useDetectiveStore } from './detective'
export const useEncyclopediaStore = defineStore('encyclopedia', {
  state: () => ({ passed: [] }),
  getters: { all: () => articles, get: () => (id) => articleMap[id], sections: () => sections, bySection: () => (sec) => articles.filter((a) => a.sec === sec) },
  actions: { answer (id, ok) { useDetectiveStore().record(ok); if (ok && !this.passed.includes(id)) { this.passed.push(id); useDetectiveStore().gainXp(8); return true } return false } },
  persist: ['passed']
})
