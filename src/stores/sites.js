import { defineStore } from 'pinia'
import { sites, siteMap } from 'src/data/archaeological-sites'
import { artefacts } from 'src/data/artefacts'
import { distance } from 'src/services/map/geo'
export const useSitesStore = defineStore('sites', {
  state: () => ({ filters: { q: '', kind: null, country: null, period: null } }),
  getters: {
    all: () => sites, get: () => (id) => siteMap[id],
    nearby: () => (site, n = 4) => sites.filter((s) => s.id !== site.id).map((s) => ({ ...s, km: distance(site.at, s.at) })).sort((a, b) => a.km - b.km).slice(0, n),
    artefactsFrom: () => (site) => artefacts.filter((a) => a.found.site === site.id || site.rel.includes(a.id))
  }
})
