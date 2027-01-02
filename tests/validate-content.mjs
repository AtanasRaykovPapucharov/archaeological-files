/** Fails when a record points nowhere, lacks a language, a source, or a translation key is missing. Run: npm run validate */
import fs from 'node:fs'
import path from 'node:path'
import { artefacts, artefactMap } from '../src/data/artefacts/index.js'
import { sites, siteMap } from '../src/data/archaeological-sites/index.js'
import { museums, museumMap } from '../src/data/museums/index.js'
import { mysteries, mysteryMap } from '../src/data/mysteries/index.js'
import { crimes, crimeMap } from '../src/data/crimes/index.js'
import { articles, articleMap } from '../src/data/encyclopedia/index.js'
import { people, peopleMap } from '../src/data/people/index.js'
import { symbols, symbolMap } from '../src/data/symbols/index.js'
import { timeline } from '../src/data/timeline/index.js'
import { civMap, periods, civilizations } from '../src/data/civilizations/index.js'
import { scenes, sceneMap } from '../src/data/chapters/index.js'
import { evidence, evidenceMap, suspects, suspectMap, puzzles, puzzleMap, cases, trueLinks, witnesses, keyEvidence } from '../src/data/investigations/index.js'
import * as ach from '../src/data/achievements/index.js'
import * as ch from '../src/data/challenges/index.js'
import bg from '../src/i18n/bg/index.js'
import en from '../src/i18n/en/index.js'
const errors = [], bad = (m) => errors.push(m)
const maps = { artefact: artefactMap, site: siteMap, museum: museumMap, mystery: mysteryMap, crime: crimeMap, article: articleMap, person: peopleMap, symbol: symbolMap }
const media = JSON.parse(fs.readFileSync(new URL('../src/data/media.json', import.meta.url)))

// both languages everywhere, and no Cyrillic leaking into English
const walk = (o, where) => {
  if (!o || typeof o !== 'object') return
  if ('bg' in o || 'en' in o) { if (!o.bg || !o.en) bad(`${where}: missing language`); else { if (/[а-яА-Я]{4,}/.test(o.en.replace(/“[^”]*”|Записахъ[^—]*—|blagodarya|хлѣбъ/g, ''))) bad(`${where}: Cyrillic in EN: ${o.en.slice(0, 60)}`); if (!/[а-яА-ЯѢѫ]/.test(o.bg) && /[a-zA-Z]{5,}/.test(o.bg)) bad(`${where}: no Cyrillic in BG: ${o.bg.slice(0, 60)}`) } return }
  for (const [k, v] of Object.entries(o)) walk(v, `${where}.${Array.isArray(o) ? o[k]?.id || k : k}`)
}
for (const [n, d] of Object.entries({ artefacts, sites, museums, mysteries, crimes, articles, people, symbols, timeline, civilizations, periods, scenes, evidence, suspects, puzzles, cases, witnesses, trueLinks, ach, ch })) walk(d, n)

for (const a of artefacts) {
  if (!a.sources?.length) bad(`${a.id}: no source`); if (a.museum && !museumMap[a.museum]) bad(`${a.id}: museum ${a.museum}`); if (a.civ && !civMap[a.civ]) bad(`${a.id}: civ`); if (!periods.some((p) => p.id === a.period)) bad(`${a.id}: period`)
  if (a.found.site && !siteMap[a.found.site]) bad(`${a.id}: site ${a.found.site}`); for (const r of a.rel) if (!artefactMap[r]) bad(`${a.id}: rel ${r}`)
  const p = periods.find((x) => x.id === a.period); if (a.civ !== 'japan' && (a.year < p.from - 1500 || a.year > p.to + 1500)) bad(`${a.id}: year ${a.year} outside ${a.period}`)
}
for (const s of sites) { if (!s.sources.length) bad(`${s.id}: no source`); if (!civMap[s.civ]) bad(`${s.id}: civ ${s.civ}`); for (const r of s.rel) if (!artefactMap[r]) bad(`${s.id}: rel ${r}`) }
for (const x of [...artefacts.map((a) => a.found.at), ...sites.map((s) => s.at), ...museums.map((m) => m.at), ...crimes.map((c) => c.at)].filter(Boolean)) if (Math.abs(x.lat) > 90 || Math.abs(x.lng) > 180) bad('coordinates')
for (const m of mysteries) { if (!m.sources.length) bad(`${m.id}: no source`); for (const r of m.rel) if (!mysteryMap[r]) bad(`${m.id}: rel ${r}`); if (m.img && !media[m.img]) console.warn(`  note: no photo recorded for mystery ${m.id}`) }
for (const c of crimes) { if (!c.sources.length) bad(`${c.id}: no source`); for (const r of c.rel) if (!artefactMap[r]) bad(`${c.id}: rel ${r}`) }
for (const a of articles) if (!a.civ) { for (const x of a.arts) if (!artefactMap[x]) bad(`${a.id}: art ${x}`); for (const x of a.mus) if (!museumMap[x]) bad(`${a.id}: mus ${x}`); if (!(a.q[2] < a.q[1].length)) bad(`${a.id}: quiz`) }
for (const p of people) if (!siteMap[p.rel]) bad(`${p.id}: rel ${p.rel}`)
for (const x of timeline) if (!maps[x.link[0]]?.[x.link[1]]) bad(`timeline ${x.link}`)
for (let i = 1; i < timeline.length; i++) if (timeline[i].year < timeline[i - 1].year) bad(`timeline order at ${timeline[i].year}`)
for (const s of scenes) { for (const c of s.choices) if (!sceneMap[c.to]) bad(`${s.id}: -> ${c.to}`); for (const g of s.gains || []) if (!evidenceMap[g]) bad(`${s.id}: gain ${g}`); if (s.puzzle && !puzzleMap[s.puzzle]) bad(`${s.id}: puzzle`); if (s.fact && !maps[s.fact.to[0]][s.fact.to[1]]) bad(`${s.id}: fact`) }
for (const e of evidence) { for (const s of e.relatedSuspects) if (!suspectMap[s]) bad(`${e.id}: ${s}`); for (const a of e.relatedArtefacts) if (!artefactMap[a]) bad(`${e.id}: ${a}`) }
for (const k of keyEvidence) if (!evidenceMap[k]) bad(`key ${k}`); for (const p of puzzles) if (!maps[p.learn[0]][p.learn[1]]) bad(`${p.id}: learn`)
for (const [a, b] of trueLinks) for (const k of [a, b]) if (!(k.startsWith('suspect:') ? suspectMap[k.slice(8)] : evidenceMap[k])) bad(`link ${k}`)
for (const c of cases) for (const x of [...c.clues, ...c.open.flatMap((o) => o[1])]) if (!x.startsWith('flag:') && !evidenceMap[x]) bad(`${c.id}: ${x}`)

// translation files: same shape, and every key used in code exists
const flat = (o, p = '') => Object.entries(o).flatMap(([k, v]) => (typeof v === 'object' ? flat(v, `${p}${k}.`) : [`${p}${k}`]))
const B = new Set(flat(bg)), E = new Set(flat(en)); for (const k of B) if (!E.has(k)) bad(`en missing ${k}`); for (const k of E) if (!B.has(k)) bad(`bg missing ${k}`)
const files = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? files(path.join(d, f.name)) : /\.(vue|js)$/.test(f.name) ? [path.join(d, f.name)] : []))
for (const f of files('src').filter((x) => !/i18n|data/.test(x))) { const s = fs.readFileSync(f, 'utf8'); for (const m of s.matchAll(/(?<![\w.])t\('([a-zA-Z0-9_.-]+)'/g)) if (!B.has(m[1])) bad(`${f}: key ${m[1]}`); for (const m of s.matchAll(/(?<![\w.])t\([^()]*\? '([a-zA-Z0-9.]+)' : '([a-zA-Z0-9.]+)'/g)) for (const k of [m[1], m[2]]) if (!B.has(k)) bad(`${f}: key ${k}`) }
const need = (pre, list) => list.forEach((k) => B.has(`${pre}.${k}`) || bad(`key ${pre}.${k}`))
need('type', [...artefacts.map((a) => a.type), ...sites.map((s) => s.kind), ...crimes.map((c) => c.kind)]); need('status', [...artefacts.map((a) => a.status), ...sites.map((s) => s.status || 'established'), ...mysteries.map((m) => m.cls)]); need('custody', artefacts.map((a) => a.custody)); need('auth', artefacts.map((a) => a.auth)); need('cstatus', crimes.map((c) => c.status)); need('evtype', evidence.map((e) => e.type)); need('prec', ['exact', 'approx', 'region', 'unknown'])

// every icon name written in the code has its SVG in services/icons.js
const mapped = new Set([...fs.readFileSync('src/services/icons.js', 'utf8').matchAll(/(\w+): mat[A-Z]/g)].map((m) => m[1]))
for (const f of files('src')) { const s = fs.readFileSync(f, 'utf8'); for (const re of [/<q-icon name="(\w+)"/g, /\bicon="(\w+)"/g, /\bicon: '(\w+)'/g, /<q-icon :name="([^"]*'\w+'[^"]*)"/g, /\bicon: [^,'}]*\? ('\w+' : '\w+')/g, /'\/[a-z-]*(?:\?[^']*)?', ('\w+')\]/g]) for (const m of s.matchAll(re)) for (const k of /'/.test(m[1]) ? [...m[1].replace(/===? '\w+'/g, '').matchAll(/'(\w+)'/g)].map((x) => x[1]) : [m[1]]) if (!mapped.has(k)) bad(`${f}: icon ${k}`) }

if (errors.length) { console.error([...new Set(errors)].join('\n')); process.exit(1) }
console.log(`OK: ${artefacts.length} artefacts, ${sites.length} sites, ${museums.length} museums, ${mysteries.length} mysteries, ${crimes.length} crimes, ${articles.length} articles, ${timeline.length} timeline entries, ${scenes.length} scenes, ${evidence.length} evidence, ${B.size} UI keys in both languages.`)
