import data from 'src/data/geo/outlines.json'
/** Reads the packed outlines made by scripts/build-geo.mjs back into GeoJSON. */
const unpack = (s) => {
  const out = []; let i = 0, x = 0, y = 0
  const num = () => { let b, shift = 0, n = 0; do { b = s.charCodeAt(i++) - 63; n |= (b & 31) << shift; shift += 5 } while (b >= 32); return n & 1 ? ~(n >> 1) : n >> 1 }
  while (i < s.length) { x += num(); y += num(); out.push([x / data.scale, y / data.scale]) }
  return out
}
const feature = (lines) => ({ type: 'Feature', properties: {}, geometry: { type: 'MultiLineString', coordinates: lines.map(unpack) } })
export const coast = feature(data.coast), borders = feature(data.borders)
