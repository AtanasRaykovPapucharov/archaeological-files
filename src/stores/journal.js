import { defineStore } from 'pinia'
export const journalKinds = ['discovery', 'note', 'theory', 'hypothesis', 'question', 'source']
/** Research notebook with tags and cross-references ({ kind, id }). */
export const useJournalStore = defineStore('journal', {
  state: () => ({ entries: [] }),
  getters: { tags: (s) => [...new Set(s.entries.flatMap((e) => e.tags))].sort() },
  actions: {
    save (e) {
      const now = new Date().toISOString()
      const i = this.entries.findIndex((x) => x.id === e.id)
      if (i >= 0) this.entries[i] = { ...this.entries[i], ...e, edited: now }
      else this.entries.unshift({ ...e, id: `j${Date.now()}`, at: now })
    },
    remove (id) { const e = this.entries.find((x) => x.id === id); this.entries = this.entries.filter((x) => x.id !== id); return e },
    restore (e) { this.entries.unshift(e) }
  },
  persist: ['entries']
})
