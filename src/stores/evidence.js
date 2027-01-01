import { defineStore } from 'pinia'
import { evidenceMap, trueLinks } from 'src/data/investigations'
import { useDetectiveStore } from './detective'

const same = (a, b, x, y) => (a === x && b === y) || (a === y && b === x)
/** Collected clues and the investigation wall. Node ids: "ev:tag", "suspect:arno", "site:magura", "note:123"… */
export const useEvidenceStore = defineStore('evidence', {
  state: () => ({ items: [], everItems: [], foundAt: {}, nodes: [], links: [], everLinks: [] }),
  getters: {
    has: (s) => (id) => s.items.includes(id),
    list: (s) => s.items.map((id) => evidenceMap[id]).filter(Boolean),
    correctLinks: (s) => s.links.filter((l) => l.ok).length
  },
  actions: {
    collect (id) {
      if (this.items.includes(id)) return false
      this.items.push(id); this.foundAt[id] = new Date().toISOString()
      if (!this.everItems.includes(id)) { this.everItems.push(id); useDetectiveStore().gainXp(10) }
      return true
    },
    addNode (id, x, y, extra = {}) { if (!this.nodes.some((n) => n.id === id)) this.nodes.push({ id, x, y, ...extra }) },
    moveNode (id, x, y) { const n = this.nodes.find((k) => k.id === id); if (n) { n.x = x; n.y = y } },
    removeNode (id) { this.nodes = this.nodes.filter((n) => n.id !== id); this.links = this.links.filter((l) => l.a !== id && l.b !== id) },
    setNote (id, text) { const n = this.nodes.find((k) => k.id === id); if (n) n.text = text },
    /** Any link is allowed. A link the case confirms is marked and rewarded once. */
    link (a, b, label = '') {
      if (a === b || this.links.some((l) => same(l.a, l.b, a, b))) return null
      const key = (n) => n.replace(/^ev:/, '')
      const hit = trueLinks.find((t) => same(t[0], t[1], key(a), key(b)))
      const l = { id: `l${Date.now()}${this.links.length}`, a, b, label, ok: !!hit, why: hit?.[2] || null }
      this.links.push(l)
      if (hit) { const k = `${hit[0]}+${hit[1]}`; if (!this.everLinks.includes(k)) { this.everLinks.push(k); useDetectiveStore().gainXp(15); useDetectiveStore().record(true) } }
      return l
    },
    setLabel (id, label) { const l = this.links.find((k) => k.id === id); if (l) l.label = label },
    unlink (id) { this.links = this.links.filter((l) => l.id !== id) },
    resetCase () { this.items = []; this.foundAt = {}; this.nodes = []; this.links = [] }
  },
  persist: ['items', 'everItems', 'foundAt', 'nodes', 'links', 'everLinks']
})
