import { defineStore } from 'pinia'
import { sceneMap, firstScene, endings } from 'src/data/chapters'
import { keyEvidence } from 'src/data/investigations'
import { useEvidenceStore } from './evidence'
import { useDetectiveStore } from './detective'

export const KILLER = 'arno'
/** Narrative: where the reader is, what they decided, and which endings they have reached. */
export const useBookStore = defineStore('book', {
  state: () => ({ scene: firstScene, flags: [], visited: [], log: [], endings: [], finished: false, runs: 0 }),
  getters: {
    current: (s) => sceneMap[s.scene] || sceneMap[firstScene],
    started: (s) => s.visited.length > 0,
    progress: (s) => { if (s.finished) return 1; const c = sceneMap[s.scene]?.ch || 1; return Math.min(0.98, (c - 1) / 9) }
  },
  actions: {
    /** Condition language used by scenes: "flag", "ev:id", "seen:scene". */
    test (cond) {
      if (!cond) return true
      if (cond.startsWith('ev:')) return useEvidenceStore().has(cond.slice(3))
      if (cond.startsWith('seen:')) return this.visited.includes(cond.slice(5))
      return this.flags.includes(cond)
    },
    choicesOf (scene) { return scene.choices.filter((c) => this.test(c.need) && !(c.hide && this.test(c.hide))) },
    textOf (scene) {
      if (!scene.variants) return scene.text
      const v = scene.variants.find((x) => x.when && this.test(x.when)) || scene.variants.find((x) => !x.when)
      return [...v.text, ...scene.text]
    },
    enter (id) {
      this.scene = id
      const first = !this.visited.includes(id)
      if (first) this.visited.push(id)
      const scene = sceneMap[id]
      const gained = (scene.puzzle ? [] : scene.gains || []).filter((e) => useEvidenceStore().collect(e))
      if (scene.ending && !this.finished) { this.finished = true; if (!this.endings.includes(scene.ending)) this.endings.push(scene.ending); useDetectiveStore().gainXp(scene.ending === 'trap' ? 200 : scene.ending === 'truth' ? 150 : 60) }
      return gained
    },
    /** Scenes with a puzzle hand over their evidence once the puzzle is done. */
    release (scene) { return (scene.gains || []).filter((e) => useEvidenceStore().collect(e)) },
    choose (choice) {
      for (const f of choice.set || []) if (!this.flags.includes(f)) this.flags.push(f)
      if (choice.xp) useDetectiveStore().gainXp(choice.xp)
      this.log.push({ from: this.scene, text: choice.t, at: new Date().toISOString() })
      return this.enter(choice.to)
    },
    accuse (suspect, proof) {
      const good = proof.filter((p) => keyEvidence.includes(p)).length
      let end = 'end-wrong'
      if (suspect === KILLER) {
        end = good >= 3 ? 'end-truth' : 'end-half'
        if (end === 'end-truth' && this.flags.includes('trustIngrid') && this.flags.includes('trustAna') && useEvidenceStore().items.length >= 20) end = 'end-trap'
      }
      this.log.push({ from: 'final-1', accused: suspect, proof, at: new Date().toISOString() })
      useDetectiveStore().deduced(suspect === KILLER)
      return this.enter(end)
    },
    restart () {
      this.$patch({ scene: firstScene, flags: [], visited: [], log: [], finished: false, runs: this.runs + 1 })
      useEvidenceStore().resetCase(); useDetectiveStore().resetCase()
    }
  },
  persist: ['scene', 'flags', 'visited', 'log', 'endings', 'finished', 'runs']
})
export const endingCount = endings.length
