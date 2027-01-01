import { defineStore } from 'pinia'
import { ranks } from 'src/data/achievements'
import { useEvidenceStore } from './evidence'
import { useBookStore } from './book'
import { cases } from 'src/data/investigations'

/** XP, rank, puzzle results, hypotheses. */
export const useDetectiveStore = defineStore('detective', {
  state: () => ({ xp: 0, puzzles: {}, attempts: 0, hits: 0, hypotheses: [], observations: {}, flawless: [], solvedEver: [] }),
  getters: {
    rankIndex: (s) => ranks.reduce((n, r, i) => (s.xp >= r.xp ? i : n), 0),
    rank () { return ranks[this.rankIndex] },
    nextRank () { return ranks[this.rankIndex + 1] || null },
    rankProgress () { const n = this.nextRank; return n ? (this.xp - this.rank.xp) / (n.xp - this.rank.xp) : 1 },
    accuracy: (s) => (s.attempts ? Math.round((s.hits / s.attempts) * 100) : null),
    solved: (s) => (id) => !!s.puzzles[id]?.done
  },
  actions: {
    gainXp (n) { this.xp += n },
    record (ok) { this.attempts++; if (ok) this.hits++ },
    /** Full XP on a clean first try, half after mistakes. */
    solve (puzzle, mistakes) {
      if (this.puzzles[puzzle.id]?.done) return 0
      this.puzzles[puzzle.id] = { done: true, mistakes }
      const again = this.solvedEver.includes(puzzle.id)
      if (!again) this.solvedEver.push(puzzle.id)
      if (!mistakes && !this.flawless.includes(puzzle.id)) this.flawless.push(puzzle.id)
      const xp = again ? 0 : mistakes ? Math.round(puzzle.xp / 2) : puzzle.xp
      this.gainXp(xp)
      return xp
    },
    deduced (ok) { this.record(ok) },
    caseState (c) {
      const book = useBookStore(), ev = useEvidenceStore()
      if (!book.visited.includes(c.opened)) return { status: 'sealed', open: c.open.map((q) => ({ q: q[0], a: null })), done: 0 }
      const has = (x) => (x.startsWith('flag:') ? book.flags.includes(x.slice(5)) : ev.has(x))
      const open = c.open.map(([q, needs, a]) => ({ q, a: needs.every(has) ? a : null }))
      const done = open.filter((o) => o.a).length
      return { status: done === open.length ? 'solved' : 'active', open, done }
    },
    casesSolved () { return cases.filter((c) => this.caseState(c).status === 'solved').length },
    observe (id, text) { if (text.trim()) this.observations[id] = text.trim(); else delete this.observations[id] },
    addHypothesis (h) { this.hypotheses.unshift({ id: `h${Date.now()}`, at: new Date().toISOString(), ...h }) },
    removeHypothesis (id) { this.hypotheses = this.hypotheses.filter((h) => h.id !== id) },
    resetCase () { this.puzzles = {}; this.hypotheses = []; this.observations = {} }
  },
  persist: ['xp', 'puzzles', 'attempts', 'hits', 'hypotheses', 'observations', 'flawless', 'solvedEver']
})
