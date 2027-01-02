/** Turns Natural Earth country outlines into the compact file the map loads. Run after updating world-atlas: npm run geo */
import fs from 'node:fs'
import { createRequire } from 'node:module'
import { mesh } from 'topojson-client'
const world = createRequire(import.meta.url)('world-atlas/countries-50m.json')
const SCALE = 250 // 0.004°, the precision of the source
/** Outlines that jump across the 180° meridian would draw a line around the whole map: cut them there. */
const cut = (lines) => lines.flatMap((line) => {
  const out = [[line[0]]]
  for (let i = 1; i < line.length; i++) { const [a, b] = [line[i - 1][0], line[i][0]]; if (Math.abs(b - a) > 180 || (Math.abs(b) > 179.9 && Math.abs(a) > 179.9)) out.push([]); out[out.length - 1].push(line[i]) }
  return out.filter((l) => l.length > 1)
})
/** Differences between neighbouring points, written as printable characters (the "encoded polyline" idea). */
const num = (v) => { let n = v < 0 ? ~(v << 1) : v << 1, s = ''; while (n >= 32) { s += String.fromCharCode((32 | (n & 31)) + 63); n >>= 5 } return s + String.fromCharCode(n + 63) }
const pack = (lines) => cut(lines).map((line) => { let x = 0, y = 0; return line.map(([lng, lat]) => { const a = Math.round(lng * SCALE), b = Math.round(lat * SCALE), s = num(a - x) + num(b - y); x = a; y = b; return s }).join('') })
const { countries, land } = world.objects
const out = { scale: SCALE, coast: pack(mesh(world, land || countries, (a, b) => a === b).coordinates), borders: pack(mesh(world, countries, (a, b) => a !== b).coordinates) }
fs.mkdirSync('src/data/geo', { recursive: true }); fs.writeFileSync('src/data/geo/outlines.json', JSON.stringify(out))
console.log(`${out.coast.length} coast lines, ${out.borders.length} border lines, ${Math.round(fs.statSync('src/data/geo/outlines.json').size / 1024)} KB`)
