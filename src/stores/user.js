import { defineStore } from 'pinia'
import { storage } from 'src/services/storage'
/** Profile, visited records and save files. */
export const useUserStore = defineStore('user', {
  state: () => ({ name: '', textSize: 1, seen: {} }),
  getters: { seenOf: (s) => (kind) => s.seen[kind] || [] },
  actions: {
    visit (kind, id) { const list = (this.seen[kind] ??= []); if (list.includes(id)) return false; list.push(id); return true },
    exportSave () {
      const keys = ['app', 'user', 'book', 'detective', 'evidence', 'collection', 'journal', 'achievement', 'encyclopedia', 'mystery']
      return JSON.stringify({ format: 'arch-files', version: 1, data: Object.fromEntries(keys.map((k) => [k, storage.get(k)]).filter(([, v]) => v)) })
    },
    importSave (text) {
      const p = JSON.parse(text)
      if (p?.format !== 'arch-files' || typeof p.data !== 'object') throw new Error('format')
      for (const [k, v] of Object.entries(p.data)) storage.set(k, v)
    }
  },
  persist: ['name', 'textSize', 'seen']
})
