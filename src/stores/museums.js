import { defineStore } from 'pinia'
import { museums, museumMap } from 'src/data/museums'
import { artefacts } from 'src/data/artefacts'
export const useMuseumsStore = defineStore('museums', {
  state: () => ({ filters: { q: '', country: null } }),
  getters: { all: () => museums, get: () => (id) => museumMap[id], holdings: () => (id) => artefacts.filter((a) => a.museum === id) }
})
