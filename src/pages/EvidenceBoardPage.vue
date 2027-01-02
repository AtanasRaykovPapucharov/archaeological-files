<script setup>
import { computed, onMounted, ref } from 'vue'
import { useQuasar } from 'quasar'
import { useEvidenceStore } from 'src/stores/evidence'
import { evidenceMap, suspects, suspectMap } from 'src/data/investigations'
import { recordOf } from 'src/services/records'
import EvidenceArt from 'src/components/detective/EvidenceArt.vue'
import SuspectPortrait from 'src/components/detective/SuspectPortrait.vue'
import PhotoPlate from 'src/components/common/PhotoPlate.vue'
import EmptyState from 'src/components/common/EmptyState.vue'
import { useL } from 'src/composables/useL'
const W = 1800, H = 1100
const $q = useQuasar(), ev = useEvidenceStore(), { t, l } = useL()
const linking = ref(false), from = ref(null), sel = ref(null), selLink = ref(null), zoom = ref(1), view = ref(null)
// real places and museums the plot touches can be pinned beside the fiction
const refs = ['site:magura', 'artefact:nebra-sky-disc', 'artefact:rogozen-treasure', 'artefact:euphronios-krater', 'museum:rim-vratsa', 'article:paleography', 'article:provenance-research', 'crime:nebra-sting']
const met = computed(() => { const m = new Set(ev.list.flatMap((e) => e.relatedSuspects)); return suspects.filter((s) => m.has(s.id)) })
const tray = computed(() => [...ev.list.map((e) => ({ id: `ev:${e.id}`, name: l(e.title), g: 'evidence' })), ...met.value.map((s) => ({ id: `suspect:${s.id}`, name: l(s.name), g: 'people' })), ...refs.map((r) => { const [k, i] = r.split(':'); return { id: r, name: l(recordOf(k, i).name), g: 'real' } })].filter((x) => !ev.nodes.some((n) => n.id === x.id)))
const of = (n) => { const i = n.id.indexOf(':'), kind = n.id.slice(0, i), id = n.id.slice(i + 1); return { kind, id, data: kind === 'ev' ? evidenceMap[id] : kind === 'suspect' ? suspectMap[id] : kind === 'note' ? null : recordOf(kind, id) } }
const nameOf = (id) => { const n = ev.nodes.find((x) => x.id === id) || { id }; const o = of(n); return o.kind === 'note' ? (n.text || t('board.note')).slice(0, 40) : l(o.data?.title || o.data?.name) }
const mediaOf = (o) => (o.kind === 'site' ? `s-${o.id}` : o.kind === 'museum' ? `m-${o.id}` : o.kind === 'crime' ? o.data.img : o.kind === 'artefact' ? o.id : null)
const free = () => { const n = ev.nodes.length; return [70 + (n % 7) * 240 + ((n * 37) % 40), 60 + (Math.floor(n / 7) % 4) * 255 + ((n * 53) % 34)] }
const pin = (x) => ev.addNode(x.id, ...free())
const pinAll = () => tray.value.filter((x) => x.g !== 'real').forEach(pin)
const addNote = () => $q.dialog({ title: t('board.newNote'), prompt: { model: '', type: 'textarea', maxlength: 160, isValid: (v) => v.trim().length > 1 }, cancel: t('common.cancel'), ok: t('board.pin') }).onOk((v) => ev.addNode(`note:${Date.now()}`, ...free(), { text: v.trim() }))

/** What each card shows. Positions are left out on purpose: dragging must not rebuild every card. */
const cards = computed(() => Object.fromEntries(ev.nodes.map((n) => { const o = of(n); return [n.id, { ...o, name: nameOf(n.id), media: mediaOf(o), tilt: `${((n.id.length * 7) % 7) - 3}deg` }] })))
const places = computed(() => new Map(ev.nodes.map((n) => [n.id, n])))

let drag = null, frame = 0
const down = (e, n) => { if (e.button) return; if (linking.value) return tap(n); drag = { n, x: e.clientX, y: e.clientY, ox: n.x, oy: n.y, moved: false }; e.currentTarget.setPointerCapture(e.pointerId) }
const move = (e) => { if (!drag) return; drag.cx = e.clientX; drag.cy = e.clientY; frame ||= requestAnimationFrame(shift) }
/** One position update per painted frame, however fast the pointer reports. */
const shift = () => { frame = 0; if (!drag) return; const e = { clientX: drag.cx, clientY: drag.cy }, dx = (e.clientX - drag.x) / zoom.value, dy = (e.clientY - drag.y) / zoom.value; if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true; if (drag.moved) ev.moveNode(drag.n.id, Math.max(0, Math.min(W - 190, drag.ox + dx)), Math.max(0, Math.min(H - 200, drag.oy + dy))) }
const up = () => { if (frame) { cancelAnimationFrame(frame); shift() } if (drag && !drag.moved) { sel.value = sel.value === drag.n.id ? null : drag.n.id; selLink.value = null } drag = null }
const tap = (n) => {
  if (!from.value) { from.value = n.id; return }
  if (from.value === n.id) { from.value = null; return }
  const r = ev.link(from.value, n.id); from.value = null
  if (!r) return $q.notify({ message: t('board.exists'), icon: 'link' })
  selLink.value = r.id; sel.value = null
  $q.notify({ message: r.ok ? l(r.why) : t('board.linked'), caption: r.ok ? t('board.confirmed') : undefined, icon: r.ok ? 'bolt' : 'link', color: r.ok ? 'secondary' : undefined })
}
const key = (e, n) => { const d = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key]; if (d) { e.preventDefault(); ev.moveNode(n.id, Math.max(0, n.x + d[0]), Math.max(0, n.y + d[1])) } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); linking.value ? tap(n) : (sel.value = n.id) } else if (e.key === 'Delete') unpin(n.id) }
const unpin = (id) => { ev.removeNode(id); sel.value = null }
const pos = (id) => { const n = places.value.get(id); return n ? [n.x + 88, n.y + 10] : [0, 0] }
const curve = (k) => { const [a, b] = pos(k.a), [c, d] = pos(k.b), m = Math.min(70, Math.hypot(c - a, d - b) * 0.14); return `M${a} ${b} Q${(a + c) / 2} ${(b + d) / 2 + m} ${c} ${d}` }
const mid = (k) => { const [a, b] = pos(k.a), [c, d] = pos(k.b), m = Math.min(70, Math.hypot(c - a, d - b) * 0.14); return [(a + c) / 2, (b + d) / 2 + m / 2] }
const label = (k) => $q.dialog({ title: t('board.label'), prompt: { model: k.label, type: 'text', maxlength: 60 }, cancel: t('common.cancel'), ok: t('common.save') }).onOk((v) => ev.setLabel(k.id, v.trim()))
const active = computed(() => ev.links.find((k) => k.id === selLink.value))
onMounted(() => { if (view.value && view.value.clientWidth < 700) zoom.value = 0.62; if (!ev.nodes.length && ev.list.length) pinAll() })
</script>
<template>
  <q-page class="bp">
    <div class="bar wrap"><h1>{{ t('board.title') }}</h1>
      <div class="row2"><button class="chip big" :aria-pressed="linking" @click="linking = !linking; from = null"><q-icon name="timeline" />{{ t(linking ? 'board.linkingOn' : 'board.linkMode') }}</button><button class="chip big" @click="addNote"><q-icon name="sticky_note_2" />{{ t('board.newNote') }}</button><button class="chip big" :aria-label="t('board.out')" @click="zoom = Math.max(.4, zoom - .15)"><q-icon name="zoom_out" /></button><button class="chip big" :aria-label="t('board.in')" @click="zoom = Math.min(1.4, zoom + .15)"><q-icon name="zoom_in" /></button><span class="small">{{ t('board.correct', { n: ev.correctLinks }) }}</span></div></div>
    <p class="wrap small muted hint" role="status">{{ linking ? (from ? t('board.second', { a: nameOf(from) }) : t('board.firstHint')) : t('board.hint') }}</p>
    <div class="split">
      <div ref="view" class="view"><div :style="{ width: W * zoom + 'px', height: H * zoom + 'px' }"><div class="wall" :style="{ width: W + 'px', height: H + 'px', transform: `scale(${zoom})` }">
        <div v-for="n in ev.nodes" :key="n.id" class="node" :class="[cards[n.id].kind, { sel: sel === n.id, from: from === n.id }]" :style="{ left: n.x + 'px', top: n.y + 'px', '--r': cards[n.id].tilt }" tabindex="0" role="button" :aria-label="cards[n.id].name" @pointerdown="down($event, n)" @pointermove="move" @pointerup="up" @pointercancel="up" @keydown="key($event, n)">
          <i class="pin" /><template v-if="cards[n.id].kind === 'ev'"><EvidenceArt :ev="cards[n.id].data" /><b>{{ l(cards[n.id].data.title) }}</b></template>
          <template v-else-if="cards[n.id].kind === 'suspect'"><SuspectPortrait :look="cards[n.id].data.look" :name="l(cards[n.id].data.name)" /><b>{{ l(cards[n.id].data.name) }}</b></template>
          <p v-else-if="cards[n.id].kind === 'note'" class="nt">{{ n.text }}</p>
          <template v-else><PhotoPlate v-if="cards[n.id].media" :media="cards[n.id].media" :name="cards[n.id].name" decor /><b>{{ cards[n.id].name }}</b><small>{{ t('board.real') }}</small></template>
        </div>
        <svg class="str" :viewBox="`0 0 ${W} ${H}`"><g v-for="k in ev.links" :key="k.id" :class="{ ok: k.ok, act: selLink === k.id }"><path :d="curve(k)" class="sh" /><path :d="curve(k)" class="ln" /><path :d="curve(k)" class="hit" @click="selLink = k.id; sel = null" /><text v-if="k.label" :x="mid(k)[0]" :y="mid(k)[1] - 8" text-anchor="middle">{{ k.label }}</text></g></svg>
        <div v-if="!ev.nodes.length" class="emp"><EmptyState :title="t('board.empty')" :text="t('board.emptyText')" icon="push_pin"><router-link class="btn main" to="/book">{{ t('home.start') }}</router-link></EmptyState></div>
      </div></div></div>
      <aside class="tray">
        <div v-if="active" class="det"><h2 class="h4">{{ t('board.link') }}</h2><p>{{ nameOf(active.a) }}<br>{{ nameOf(active.b) }}</p><p v-if="active.ok"><q-icon name="bolt" /> {{ l(active.why) }}</p><div class="row2"><button class="btn quiet" @click="label(active)">{{ t('board.label') }}</button><button class="btn quiet" @click="ev.unlink(active.id); selLink = null">{{ t('board.cut') }}</button></div></div>
        <div v-else-if="sel" class="det"><h2 class="h4">{{ nameOf(sel) }}</h2><p class="small">{{ of({ id: sel }).kind === 'ev' ? l(of({ id: sel }).data.detail) : of({ id: sel }).kind === 'suspect' ? l(of({ id: sel }).data.link) : '' }}</p><button class="btn quiet" @click="unpin(sel)">{{ t('board.unpin') }}</button></div>
        <h2 class="h4">{{ t('board.tray') }}</h2><button v-if="tray.some((x) => x.g !== 'real')" class="btn" @click="pinAll">{{ t('board.pinAll') }}</button>
        <template v-for="g in ['evidence', 'people', 'real']" :key="g"><template v-if="tray.some((x) => x.g === g)"><p class="small muted gh">{{ t(`board.g.${g}`) }}</p><button v-for="x in tray.filter((k) => k.g === g)" :key="x.id" class="ti" @click="pin(x)"><q-icon name="push_pin" />{{ x.name }}</button></template></template>
      </aside>
    </div>
  </q-page>
</template>
<style scoped>
.bar { display: flex; flex-wrap: wrap; gap: 14px; justify-content: space-between; align-items: center; padding-top: 22px; } .bar h1 { font-size: 2rem; } .big { min-height: 44px; } .hint { margin: 8px auto 12px; }
.split { display: grid; grid-template-columns: minmax(0, 1fr) 260px; height: calc(100vh - 210px); min-height: 520px; } @media (max-width: 820px) { .split { grid-template-columns: 1fr; height: auto; } .view { height: 62vh; } }
.view { --sb-bed: #2c2018; --sb-rail: #c4213f; --sb-run: #b08a4c; --sb-hot: #f4d68f; --sb-cut: #2c2018; overflow: auto; overscroll-behavior: contain; background: #2c2018; touch-action: pan-x pan-y; } .wall { position: relative; transform-origin: 0 0; background-color: #4a3423; background-image: radial-gradient(#0003 1px, transparent 1.6px), radial-gradient(#fff1 1px, transparent 1.4px), radial-gradient(ellipse at 45% 30%, #7a5a3a, #33241a 90%); background-size: 9px 9px, 13px 13px, 100% 100%; }
.node { position: absolute; width: 176px; background: #f3ead4; color: #241c12; padding: 8px 8px 10px; transform: rotate(var(--r)); box-shadow: 0 9px 16px #0009; cursor: grab; touch-action: none; user-select: none; font-size: .88rem; line-height: 1.2; } .node:active { cursor: grabbing; } .node b { display: block; padding-top: 7px; font-weight: 600; } .node small { color: #6d5a3a; } .node.suspect { width: 142px; } .node.note { background: #e9cf7c; width: 168px; } .nt { margin: 6px 0; font: italic 1.02rem/1.3 var(--prose); overflow-wrap: anywhere; } .node :deep(img) { pointer-events: none; }
.sel { outline: 3px solid #f4d68f; } .from { outline: 4px solid #ff5f7c; } .pin { position: absolute; top: -7px; left: 50%; width: 16px; height: 16px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #ff9db0, #a3183a 60%); box-shadow: 2px 4px 4px #0008; z-index: 2; }
.str { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; } .str path { fill: none; } .sh { stroke: #0007; stroke-width: 4; transform: translate(3px, 6px); } .ln { stroke: #c4213f; stroke-width: 3; } .ok .ln { stroke: #ff4967; stroke-width: 4.5; } .act .ln { stroke: #ffd27a; } .hit { stroke: transparent; stroke-width: 22; pointer-events: stroke; cursor: pointer; } text { fill: #fff3d6; font: 600 17px var(--ui); paint-order: stroke; stroke: #2c2018; stroke-width: 6px; }
.tray { overflow: auto; background: var(--bg2); padding: 18px; display: grid; gap: 6px; align-content: start; } .gh { margin: 12px 0 2px; } .ti { display: flex; gap: 8px; align-items: center; text-align: left; border: 0; background: none; color: var(--ink); min-height: 40px; cursor: pointer; padding: 4px; line-height: 1.25; } .ti:hover { color: var(--gold); } .ti .q-icon { color: var(--winetext); } .det { background: var(--panel); padding: 14px; margin-bottom: 14px; } .det p { margin: 8px 0; }
.emp { position: absolute; left: 60px; top: 70px; width: 420px; background: var(--panel); }
</style>
