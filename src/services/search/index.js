import { artefacts } from 'src/data/artefacts'
import { sites } from 'src/data/archaeological-sites'
import { museums } from 'src/data/museums'
import { mysteries } from 'src/data/mysteries'
import { crimes } from 'src/data/crimes'
import { articles } from 'src/data/encyclopedia'
import { people } from 'src/data/people'
import { symbols } from 'src/data/symbols'

export const fold = (s) => (s || '').toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
const both = (v) => (v ? `${v.bg} ${v.en}` : '')
const entry = (kind, r, to, extra = '') => ({ kind, id: r.id, name: r.name, to, hay: fold(`${both(r.name)} ${Array.isArray(r.alt) ? r.alt.join(' ') : ''} ${extra}`), deep: fold(both(r.desc) + both(r.intro) + both(r.bio)) })

let index
/** Built once on first search; both languages are searchable whichever one is active. */
const build = () => [
  ...artefacts.map((a) => entry('artefact', a, `/artefacts/${a.id}`, `${a.inv || ''} ${both(a.found?.place)}`)),
  ...sites.map((a) => entry('site', a, `/sites/${a.id}`, both(a.region))),
  ...museums.map((a) => entry('museum', a, `/museums/${a.id}`, both(a.city))),
  ...mysteries.map((a) => entry('mystery', a, `/mysteries/${a.id}`)),
  ...crimes.map((a) => entry('crime', a, `/art-crime/${a.id}`, both(a.object))),
  ...articles.map((a) => entry('article', a, `/encyclopedia/${a.id}`)),
  ...people.map((a) => entry('person', a, `/people/${a.id}`)),
  ...symbols.map((a) => entry('symbol', a, `/symbols/${a.id}`))
]
export function search (query, limit = 24) {
  index ??= build()
  const words = fold(query).split(/\s+/).filter(Boolean)
  if (!words.length) return []
  return index.map((e) => {
    let score = 0
    for (const w of words) { if (e.hay.startsWith(w)) score += 6; else if (e.hay.includes(' ' + w)) score += 4; else if (e.hay.includes(w)) score += 2; else if (e.deep.includes(w)) score += 1; else return null }
    return { ...e, score }
  }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, limit)
}
