import { defineStore } from 'pinia'
import { artefactMap } from 'src/data/artefacts'
/** Personal virtual collection: saved objects, named galleries, notes. */
export const useCollectionStore = defineStore('collection', {
  state: () => ({ saved: [], notes: {}, galleries: [], photos: [], compare: [] }),
  getters: { has: (s) => (id) => s.saved.includes(id), items: (s) => s.saved.map((id) => artefactMap[id]).filter(Boolean) },
  actions: {
    toggle (id) { if (this.saved.includes(id)) { this.saved = this.saved.filter((x) => x !== id); this.galleries.forEach((g) => { g.items = g.items.filter((x) => x !== id) }); return false } this.saved.unshift(id); return true },
    note (id, text) { if (text.trim()) this.notes[id] = text.trim(); else delete this.notes[id] },
    createGallery (name) { const g = { id: `g${Date.now()}`, name: name.trim(), items: [] }; this.galleries.push(g); return g },
    renameGallery (id, name) { const g = this.galleries.find((x) => x.id === id); if (g && name.trim()) g.name = name.trim() },
    removeGallery (id) { this.galleries = this.galleries.filter((g) => g.id !== id) },
    toggleIn (gid, id) { const g = this.galleries.find((x) => x.id === gid); if (!g) return; g.items = g.items.includes(id) ? g.items.filter((x) => x !== id) : [...g.items, id]; if (!this.saved.includes(id)) this.saved.unshift(id) },
    togglePhoto (k) { this.photos = this.photos.includes(k) ? this.photos.filter((x) => x !== k) : [k, ...this.photos] },
    toggleCompare (id) { this.compare = this.compare.includes(id) ? this.compare.filter((x) => x !== id) : [...this.compare, id].slice(-3) }
  },
  persist: ['saved', 'notes', 'galleries', 'photos', 'compare']
})
