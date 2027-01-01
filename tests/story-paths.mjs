/** Plays random readings of the novel until every scene and ending is reached; fails on a dead end. */
import { sceneMap, scenes, firstScene, endings } from '../src/data/chapters/index.js'
import { suspects, keyEvidence } from '../src/data/investigations/index.js'
const seenScenes = new Set(), seenEndings = {}, perRun = []
let dead = 0
const play = () => {
  const flags = new Set(), visited = new Set(), ev = new Set(); let id = firstScene, steps = 0
  const test = (c) => !c || (c.startsWith('ev:') ? ev.has(c.slice(3)) : c.startsWith('seen:') ? visited.has(c.slice(5)) : flags.has(c))
  while (steps++ < 200) {
    const s = sceneMap[id]; visited.add(id); seenScenes.add(id); (s.gains || []).forEach((g) => ev.add(g))
    if (s.ending) { seenEndings[s.ending] = (seenEndings[s.ending] || 0) + 1; perRun.push(ev.size); return }
    if (s.deduce) {
      const who = Math.random() < 0.7 ? 'arno' : suspects[Math.floor(Math.random() * 6)].id, pool = [...ev].sort(() => Math.random() - 0.5), proof = pool.slice(0, 4), good = proof.filter((p) => keyEvidence.includes(p)).length
      if (ev.size < 3) { dead++; console.error('not enough evidence to accuse'); return }
      id = who !== 'arno' ? 'end-wrong' : good < 3 ? 'end-half' : flags.has('trustIngrid') && flags.has('trustAna') && ev.size >= 20 ? 'end-trap' : 'end-truth'; continue
    }
    const open = s.choices.filter((c) => test(c.need) && !(c.hide && test(c.hide)))
    if (!open.length) { dead++; console.error('DEAD END at', id, [...flags]); return }
    const c = open[Math.floor(Math.random() * open.length)]; (c.set || []).forEach((f) => flags.add(f)); id = c.to
  }
  dead++; console.error('endless loop at', id)
}
for (let i = 0; i < 20000; i++) play()
const missing = scenes.filter((s) => !seenScenes.has(s.id)).map((s) => s.id), noEnd = endings.filter((e) => !seenEndings[e.id]).map((e) => e.id)
console.log('endings reached:', seenEndings, '| evidence per reading:', Math.min(...perRun), '-', Math.max(...perRun))
if (dead || missing.length || noEnd.length) { console.error({ dead, missing, noEnd }); process.exit(1) }
console.log(`OK: ${scenes.length} scenes reachable, no dead ends in 20,000 readings.`)
