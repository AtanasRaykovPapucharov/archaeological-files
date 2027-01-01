import { defineStore } from 'pinia'
import { sites } from 'src/data/archaeological-sites'
import { artefacts } from 'src/data/artefacts'
import { museums, museumMap } from 'src/data/museums'
import { crimes } from 'src/data/crimes'
import { fold } from 'src/services/search'

const kindOfSite = { site: 'site', city: 'site', burial: 'site', monument: 'monument', cave: 'cave', wreck: 'wreck' }
/** Every mappable record flattened to one shape. Artefacts yield two points: where found and where kept. */
const points = [
  ...sites.map((s) => ({ key: `site:${s.id}`, cat: s.status === 'disputed-reading' ? 'disputed' : kindOfSite[s.kind], baseCat: kindOfSite[s.kind], id: s.id, rec: 'site', name: s.name, at: s.at, country: s.country, period: s.period, civ: s.civ, type: s.kind, img: `s-${s.id}`, text: s.desc })),
  ...artefacts.filter((a) => a.found.at && a.found.at.precision !== 'region').map((a) => ({ key: `found:${a.id}`, cat: a.status === 'disputed-reading' ? 'disputed' : 'artefact', id: a.id, rec: 'artefact', role: 'found', name: a.name, at: a.found.at, country: a.country, period: a.period, civ: a.civ, type: a.type, img: a.id, text: a.desc })),
  ...artefacts.filter((a) => a.museum && museumMap[a.museum]).map((a) => ({ key: `kept:${a.id}`, cat: 'custody', id: a.id, rec: 'artefact', role: 'kept', name: a.name, at: museumMap[a.museum].at, country: museumMap[a.museum].country, period: a.period, civ: a.civ, type: a.type, img: a.id, text: a.desc })),
  ...museums.map((m) => ({ key: `museum:${m.id}`, cat: 'museum', id: m.id, rec: 'museum', name: m.name, at: m.at, country: m.country, type: 'museum', img: `m-${m.id}`, text: m.desc })),
  ...crimes.map((c) => ({ key: `crime:${c.id}`, cat: 'lost', id: c.id, rec: 'crime', name: c.name, at: c.at, country: null, type: c.kind, img: c.img, text: c.event }))
]
export const mapCategories = ['site', 'artefact', 'museum', 'monument', 'cave', 'wreck', 'disputed', 'lost', 'custody']
export const useMapStore = defineStore('map', {
  state: () => ({ cats: ['site', 'artefact', 'monument', 'cave', 'wreck', 'disputed', 'museum', 'lost'], q: '', period: null, civ: null, country: null, type: null, view: 'map', projection: 'globe', selected: null, online: false }),
  getters: {
    points: () => points,
    visible: (s) => {
      const q = fold(s.q)
      return points.filter((p) => s.cats.includes(p.cat) && (!q || fold(`${p.name.bg} ${p.name.en}`).includes(q)) && (!s.period || p.period === s.period) && (!s.civ || p.civ === s.civ) && (!s.country || p.country === s.country) && (!s.type || p.type === s.type))
    },
    selectedPoint: (s) => points.find((p) => p.key === s.selected) || null
  },
  actions: {
    toggle (c) { this.cats = this.cats.includes(c) ? this.cats.filter((x) => x !== c) : [...this.cats, c] },
    clear () { this.q = ''; this.period = this.civ = this.country = this.type = null }
  },
  persist: ['cats', 'view', 'projection']
})
