import { defineStore } from 'pinia'
import { storage } from 'src/services/storage'
const KEYS = ['app', 'user', 'book', 'detective', 'evidence', 'collection', 'journal', 'achievement', 'encyclopedia', 'mystery']
/** Profile, visited records and save files. */
export const useUserStore = defineStore('user', {
  state: () => ({ name: '', textSize: 1, seen: {} }),
  getters: { seenOf: (s) => (kind) => s.seen[kind] || [] },
  actions: {
    visit (kind, id) { const list = (this.seen[kind] ??= []); if (list.includes(id)) return false; list.push(id); return true },
    exportSave () {
      return JSON.stringify({ format: 'arch-files', version: 1, data: Object.fromEntries(KEYS.map((k) => [k, storage.get(k)]).filter(([, v]) => v)) })
    },
    importSave (text) {
      const p = JSON.parse(text)
      if (p?.format !== 'arch-files' || !p.data || typeof p.data !== 'object') throw new Error('format')
      for (const k of KEYS) if (p.data[k] && typeof p.data[k] === 'object') storage.set(k, p.data[k])
    }
  },
  persist: ['name', 'textSize', 'seen']
})
