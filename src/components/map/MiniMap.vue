<script setup>
import { onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { useQuasar } from 'quasar'
import { arc } from 'src/services/map/geo'
/** Small map for detail pages: points, an optional journey line and an optional extent box. */
const props = defineProps({ points: { type: Array, default: () => [] }, center: Array, zoom: { type: Number, default: 2.4 }, path: Boolean, box: Array, still: Boolean })
const $q = useQuasar(), el = ref(null), map = shallowRef(null), failed = ref(false)
let eng, marks = [], io
const draw = () => {
  const m = map.value; if (!m) return
  marks.forEach((x) => x.remove()); marks = []
  for (const p of props.points) { const d = eng.dot(p.kind, !!p.label); if (p.label) { const s = document.createElement('b'); s.textContent = p.label; d.append(s) } marks.push(new eng.maplibregl.Marker({ element: d }).setLngLat([p.lng, p.lat]).addTo(m)) }
  const lines = { type: 'FeatureCollection', features: props.path ? props.points.slice(1).map((p, i) => ({ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: arc(props.points[i], p) } })) : [] }
  const b = props.box, area = { type: 'FeatureCollection', features: b ? [{ type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [[[b[0], b[1]], [b[2], b[1]], [b[2], b[3]], [b[0], b[3]], [b[0], b[1]]]] } }] : [] }
  if (m.getSource('route')) { m.getSource('route').setData(lines); m.getSource('area').setData(area) } else {
    m.addSource('route', { type: 'geojson', data: lines }); m.addSource('area', { type: 'geojson', data: area })
    m.addLayer({ id: 'area', type: 'fill', source: 'area', paint: { 'fill-color': '#d0ab62', 'fill-opacity': 0.22 } }); m.addLayer({ id: 'route', type: 'line', source: 'route', paint: { 'line-color': '#e0526c', 'line-width': 2.5, 'line-dasharray': [2, 1.4] } })
  }
}
const frame = (anim) => {
  const m = map.value; if (!m) return
  if (props.box) return m.fitBounds([[props.box[0], props.box[1]], [props.box[2], props.box[3]]], { padding: 40, animate: anim })
  if (props.center) return m.jumpTo({ center: props.center, zoom: props.zoom })
  const P = props.points; if (!P.length) return
  const s = [Math.min(...P.map((p) => p.lng)), Math.min(...P.map((p) => p.lat)), Math.max(...P.map((p) => p.lng)), Math.max(...P.map((p) => p.lat))]
  if (s[2] - s[0] < 0.5 && s[3] - s[1] < 0.5) m.jumpTo({ center: [P[0].lng, P[0].lat], zoom: 3.6 }); else m.fitBounds([[s[0], s[1]], [s[2], s[3]]], { padding: 56, maxZoom: 5, animate: anim })
}
const start = async () => {
  try {
    eng = await import('./engine.js')
    if (!el.value) return
    const m = new eng.maplibregl.Map({ container: el.value, style: eng.style($q.dark.isActive, 'mercator', false), center: props.center || [20, 35], zoom: props.zoom, minZoom: 0.6, maxZoom: 9, attributionControl: false, cooperativeGestures: false, interactive: !props.still, scrollZoom: false })
    m.on('load', () => { map.value = m; draw(); frame(false) })
  } catch { failed.value = true }
}
onMounted(() => { io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); start() } }, { rootMargin: '200px' }); io.observe(el.value) })
watch(() => [props.points, props.box], () => { draw(); frame(true) }, { deep: true })
watch(() => $q.dark.isActive, (d) => { const m = map.value; if (m) { m.setStyle(eng.style(d, 'mercator', false)); m.once('styledata', () => setTimeout(draw, 60)) } })
onBeforeUnmount(() => { io?.disconnect(); map.value?.remove() })
</script>
<template><div class="mini"><div ref="el" class="c" /><p v-if="failed" class="muted">WebGL</p></div></template>
<style scoped>.mini { position: relative; min-height: 260px; background: #0b1322; } .body--light .mini { background: #b9c6c2; } .c { position: absolute !important; inset: 0; }</style>
<style>
.mdot { width: 11px; height: 11px; border-radius: 50%; background: var(--c); box-shadow: 0 0 0 2px #0d1626, 0 0 12px var(--c); display: block; } .mdot.big { width: 16px; height: 16px; } .mdot b { position: absolute; left: 50%; top: 20px; transform: translateX(-50%); white-space: nowrap; font: 600 13px var(--ui); background: #0d1626; color: #efe6d2; padding: 3px 8px; }
.maplibregl-map { font-family: var(--ui) !important; }
</style>
