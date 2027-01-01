import { defineStore } from 'pinia'
import { watch } from 'vue'
import { Notify } from 'quasar'
import { achievements, bulgarianTreasures, secrets } from 'src/data/achievements'
import { artefactMap } from 'src/data/artefacts'
import { i18n } from 'src/boot/i18n'
import { useUserStore } from './user'
import { useBookStore } from './book'
import { useDetectiveStore } from './detective'
import { useEvidenceStore } from './evidence'
import { useEncyclopediaStore } from './encyclopedia'
import { useMysteryStore } from './mystery'
import { useCollectionStore } from './collection'
import { useJournalStore } from './journal'

export const useAchievementStore = defineStore('achievement', {
  state: () => ({ unlocked: {} }),
  getters: {
    count: (s) => Object.keys(s.unlocked).length,
    snapshot () {
      const u = useUserStore(), b = useBookStore(), d = useDetectiveStore(), e = useEvidenceStore(), m = useMysteryStore(), c = useCollectionStore()
      const seen = u.seenOf
      return {
        evidence: e.everItems.length, links: e.everLinks.length, flawless: d.flawless.length, endings: b.endings.length, ending: (x) => b.endings.includes(x), seen: (x) => b.visited.includes(x) || b.runs > 0, solved: (x) => d.solvedEver.includes(x),
        bulgarian: seen('artefact').filter((x) => bulgarianTreasures.includes(x)).length, artefactsOf: (civ) => seen('artefact').filter((x) => artefactMap[x]?.civ === civ).length,
        museums: seen('museum').length, crimes: seen('crime').length, mysteries: seen('mystery').length, sites: seen('site').length, articles: useEncyclopediaStore().passed.length,
        forgery: m.labSolved, daily: m.dailySolved, saved: c.saved.length, notes: useJournalStore().entries.length
      }
    },
    progress () { const s = this.snapshot; return achievements.map((a) => ({ ...a, now: Math.min(a.goal, a.value(s)), at: this.unlocked[a.id] || null })) },
    /** Secret Archive opens with the number of achievements plus solved lab cases. */
    keys () { return this.count + useMysteryStore().labSolved },
    secrets () { return secrets.map((x) => ({ ...x, open: this.keys >= x.need })) }
  },
  actions: {
    watchAll () {
      watch(() => this.progress.filter((p) => p.now >= p.goal).map((p) => p.id), (ids) => {
        for (const id of ids) {
          if (this.unlocked[id]) continue
          this.unlocked[id] = new Date().toISOString()
          useDetectiveStore().gainXp(25)
          const a = achievements.find((x) => x.id === id)
          Notify.create({ icon: a.icon, color: 'secondary', textColor: 'white', message: i18n.global.t('ach.unlocked'), caption: a.name[i18n.global.locale.value] })
        }
      }, { immediate: true })
    }
  },
  persist: ['unlocked']
})
