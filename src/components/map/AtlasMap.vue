<script setup>
import { onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { useQuasar } from 'quasar'
import { arc } from 'src/services/map/geo'
import { icons } from 'src/services/icons'
import { useL } from 'src/composables/useL'
/** Main atlas. Groups markers by screen distance so dense regions stay readable on globe and flat map alike. */
const props = defineProps({ points: Array, selected: Object, projection: String, online: Boolean })
const emit = defineEmits(['select', 'fail'])
const { l, t } = useL(), $q = useQuasar(), el = ref(null), map = shallowRef(null)
let eng, marks = [], ro
const SVG = 'http://www.w3.org/2000/svg'
/** Icon strings are "path@@style@@transform", several joined with "&&". */
const glyph = (name) => {
  const s = document.createElementNS(SVG, 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true')
  for (const part of icons[name].split('|')[0].split('&&')) { const [d, css, turn] = part.split('@@'), p = document.createElementNS(SVG, 'path'); p.setAttribute('d', d); if (css) p.style.cssText = css; if (turn) p.setAttribute('transform', turn); s.append(p) }
  return s
}
const clearMarks = () => { marks.forEach((m) => m.remove()); marks = [] }
const layout = () => {
  const m = map.value; if (!m) return
  clearMarks()
  const c = m.getCanvas(), w = c.clientWidth, h = c.clientHeight, center = m.getCenter(), globe = props.projection === 'globe' && m.getZoom() < 5
  const near = (p) => { if (!globe) return true; const r = Math.PI / 180; return Math.sin(p.at.lat * r) * Math.sin(center.lat * r) + Math.cos(p.at.lat * r) * Math.cos(center.lat * r) * Math.cos((p.at.lng - center.lng) * r) > 0.16 }
  const groups = [], R = m.getZoom() > 7.5 ? 4 : 32
  for (const p of props.points) {
    if (!near(p)) continue
    const q = m.project([p.at.lng, p.at.lat]); if (q.x < -40 || q.y < -40 || q.x > w + 40 || q.y > h + 40) continue
    const g = groups.find((k) => Math.hypot(k.x - q.x, k.y - q.y) < R); if (g) g.items.push(p); else groups.push({ x: q.x, y: q.y, items: [p] })
  }
  for (const g of groups) {
    const one = g.items.length === 1 ? g.items[0] : g.items.find((p) => p.key === props.selected?.key), b = document.createElement('button')
    const single = g.items.length === 1
    b.className = `mk${single ? '' : ' many'}${one && one.key === props.selected?.key ? ' on' : ''}`; b.style.setProperty('--c', eng.colors[(one || g.items[0]).cat])
    if (single) { b.append(glyph(eng.icons[g.items[0].cat])); b.title = l(g.items[0].name); b.setAttribute('aria-label', l(g.items[0].name)) } else { b.textContent = g.items.length; b.title = g.items.slice(0, 6).map((p) => l(p.name)).join('\n'); b.setAttribute('aria-label', t('map.cluster', { n: g.items.length })) }
    b.addEventListener('click', (e) => { e.stopPropagation(); if (single) return emit('select', g.items[0]); const ls = g.items.map((p) => p.at), spread = Math.max(...ls.map((a) => Math.abs(a.lng - ls[0].lng) + Math.abs(a.lat - ls[0].lat))); if (spread < 0.02 || m.getZoom() > 8) return emit('select', g.items[0], g.items); m.easeTo({ center: [ls.reduce((s, a) => s + a.lng, 0) / ls.length, ls.reduce((s, a) => s + a.lat, 0) / ls.length], zoom: m.getZoom() + 1.9 }) })
    const anchor = g.items[0].at
    // MapLibre positions the wrapper with `transform`; the button inside is free to rotate and scale
    const holder = document.createElement('div'); holder.className = 'mkh'; holder.append(b)
    marks.push(new eng.maplibregl.Marker({ element: holder }).setLngLat([anchor.lng, anchor.lat]).addTo(m))
  }
}
const route = () => {
  const m = map.value; if (!m || !m.isStyleLoaded?.()) return setTimeout(() => map.value && route(), 120)
  const p = props.selected, other = p?.rec === 'artefact' ? p.pair : null
  const data = { type: 'FeatureCollection', features: other ? [{ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: p.role === 'found' ? arc(p.at, other) : arc(other, p.at) } }] : [] }
  if (m.getSource('route')) m.getSource('route').setData(data); else { m.addSource('route', { type: 'geojson', data }); m.addLayer({ id: 'route', type: 'line', source: 'route', paint: { 'line-color': '#ff6a83', 'line-width': 2.5, 'line-dasharray': [2, 1.4] } }) }
}
const fly = (p) => map.value?.easeTo({ center: [p.at.lng, p.at.lat], zoom: Math.max(map.value.getZoom(), 4.2), duration: 1100 })
const home = () => map.value?.easeTo({ center: [22, 32], zoom: innerWidth < 700 ? 1 : 1.9, duration: 900 })
const zoomBy = (d) => map.value?.easeTo({ zoom: map.value.getZoom() + d, duration: 300 })
defineExpose({ fly, home, zoomBy })
onMounted(async () => {
  try {
    eng = await import('./engine.js')
    if (!el.value) return
    const m = new eng.maplibregl.Map({ container: el.value, style: eng.style($q.dark.isActive, props.projection, props.online), center: [22, 32], zoom: innerWidth < 700 ? 1 : 1.9, minZoom: 0.5, maxZoom: props.online ? 16 : 9, attributionControl: { compact: true } })
    m.on('load', () => { map.value = m; layout(); route(); if (props.selected) fly(props.selected) }); m.on('moveend', layout)
    ro = new ResizeObserver(() => m.resize()); ro.observe(el.value)
  } catch (e) { console.warn(e); emit('fail') }
})
const restyle = () => { const m = map.value; if (!m) return; m.setStyle(eng.style($q.dark.isActive, props.projection, props.online), { diff: false }); m.setMaxZoom(props.online ? 16 : 9); m.once('idle', () => { route(); layout() }) }
watch(() => [$q.dark.isActive, props.projection, props.online], restyle)
watch(() => props.points, layout); watch(() => props.selected, () => { layout(); route() })
onBeforeUnmount(() => { ro?.disconnect(); clearMarks(); map.value?.remove() })
</script>
<template><div ref="el" class="am" :aria-label="t('map.title')" /></template>
<style scoped>.am { width: 100%; height: 100%; background: #070c16; } .body--light .am { background: #93a5a5; }</style>
<style>
.mkh:hover, .mkh:has(.on) { z-index: 9; }
.mk { position: relative; width: 30px; height: 30px; border-radius: 50% 50% 50% 8%; rotate: -45deg; border: 2px solid #0d1626; background: var(--c); color: #0d1626; display: grid; place-items: center; cursor: pointer; padding: 0; box-shadow: 0 3px 8px #0009; } .mk svg { width: 17px; height: 17px; fill: currentColor; rotate: 45deg; } .mk:hover, .mk.on { z-index: 9; scale: 1.25; } .mk.on { border-color: #fff; }
.mk.many { rotate: 0deg; border-radius: 50%; width: 36px; height: 36px; background: #16243c; color: #f5ecd6; border-color: var(--c); font: 600 14px var(--ui); }
@media (pointer: coarse) { .mk::after { content: ''; position: absolute; inset: -8px; } }
</style>
