import { defineStore } from 'pinia'
import { artefacts, artefactMap } from 'src/data/artefacts'
import { museumMap } from 'src/data/museums'
import { fold } from 'src/services/search'

const empty = () => ({ q: '', type: null, civ: null, period: null, country: null, museum: null, material: null, custody: null, tag: null, sort: 'name' })
export const useArtefactsStore = defineStore('artefacts', {
  state: () => ({ filters: empty() }),
  getters: {
    all: () => artefacts,
    get: () => (id) => artefactMap[id],
    filtered: (s) => (lang) => {
      const f = s.filters, q = fold(f.q)
      const rows = artefacts.filter((a) =>
        (!q || fold(`${a.name.bg} ${a.name.en} ${a.alt.join(' ')} ${a.inv || ''} ${a.desc[lang]} ${a.found.place[lang]}`).includes(q)) &&
        (!f.type || a.type === f.type) && (!f.civ || a.civ === f.civ) && (!f.period || a.period === f.period) && (!f.country || a.country === f.country) &&
        (!f.museum || a.museum === f.museum) && (!f.custody || a.custody === f.custody) && (!f.tag || a.tags.includes(f.tag)) &&
        (!f.material || fold(a.material.en).includes(f.material)))
      return rows.sort((a, b) => (f.sort === 'old' ? a.year - b.year : f.sort === 'new' ? b.year - a.year : a.name[lang].localeCompare(b.name[lang], lang)))
    },
    options: () => (key) => [...new Set(artefacts.map((a) => a[key]).filter(Boolean))],
    museumOf: () => (a) => museumMap[a.museum] || null,
    active: (s) => Object.entries(s.filters).filter(([k, v]) => v && k !== 'sort').length
  },
  actions: { reset (keep = {}) { this.filters = { ...empty(), ...keep } } }
})
export const materials = ['gold', 'silver', 'bronze', 'marble', 'limestone', 'clay', 'parchment', 'iron', 'glass', 'ivory', 'basalt']
