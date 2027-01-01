import { defineStore } from 'pinia'
import { mysteries, mysteryMap } from 'src/data/mysteries'
import { useDetectiveStore } from './detective'
import { dayKey } from 'src/composables/useToday'
/** Mystery Archive, Forgery Lab and daily challenges. */
export const useMysteryStore = defineStore('mystery', {
  state: () => ({ lab: {}, daily: {} }),
  getters: { all: () => mysteries, get: () => (id) => mysteryMap[id], labSolved: (s) => Object.keys(s.lab).length, dailySolved: (s) => Object.values(s.daily).filter((d) => d.ok).length, today: (s) => s.daily[dayKey()] || null },
  actions: {
    solveLab (id, mistakes) { if (this.lab[id]) return 0; this.lab[id] = { mistakes }; const xp = mistakes ? 10 : 20; useDetectiveStore().gainXp(xp); return xp },
    answerDaily (i, ok) { if (this.daily[dayKey()]) return; this.daily[dayKey()] = { i, ok }; useDetectiveStore().record(ok); if (ok) useDetectiveStore().gainXp(15) }
  },
  persist: ['lab', 'daily']
})
