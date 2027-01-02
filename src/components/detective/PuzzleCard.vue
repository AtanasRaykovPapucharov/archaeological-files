<script setup>
import { computed, ref } from 'vue'
import { useDetectiveStore } from 'src/stores/detective'
import RefLink from 'src/components/common/RefLink.vue'
import GalaScene from './GalaScene.vue'
import { useL } from 'src/composables/useL'
/** Plays any puzzle from data. `lab` mode leaves the score to the parent (Forgery Lab). */
const props = defineProps({ puzzle: Object, lab: Boolean, done: Boolean })
const emit = defineEmits(['solved'])
const det = useDetectiveStore(), { t, l } = useL()
const kind = computed(() => props.puzzle.kind || 'mark')
const picked = ref([]), revealed = ref([]), mistakes = ref(0), gained = ref(0), hint = ref('')
const finished = computed(() => props.done || (!props.lab && det.solved(props.puzzle.id)) || justDone.value)
const justDone = ref(false)
const need = computed(() => kind.value === 'mark' ? props.puzzle.lines.filter((x) => x[1]).length : kind.value === 'scene' ? props.puzzle.spots.filter((x) => x.ok).length : 1)

const finish = () => { justDone.value = true; gained.value = props.lab ? 0 : det.solve(props.puzzle, mistakes.value); emit('solved', mistakes.value) }
const toggle = (i) => { if (finished.value) return; picked.value = picked.value.includes(i) ? picked.value.filter((x) => x !== i) : [...picked.value, i]; hint.value = '' }
const check = () => {
  const right = props.puzzle.lines.map((x, i) => (x[1] ? i : -1)).filter((i) => i >= 0)
  const wrong = picked.value.filter((i) => !right.includes(i)), missing = right.filter((i) => !picked.value.includes(i))
  const ok = !wrong.length && !missing.length
  det.record(ok)
  if (ok) return finish()
  mistakes.value++
  revealed.value = [...new Set([...revealed.value, ...wrong])]
  picked.value = picked.value.filter((i) => right.includes(i))
  hint.value = wrong.length ? t('puzzle.wrongMarks', wrong.length) : t('puzzle.missing', missing.length)
}
const choose = (i) => {
  if (finished.value || revealed.value.includes(i)) return
  const ok = props.puzzle.options[i][1]
  revealed.value.push(i); det.record(ok)
  if (ok) finish(); else { mistakes.value++; hint.value = l(props.puzzle.options[i][2]) }
}
const spot = (s) => {
  if (revealed.value.includes(s.id)) { hint.value = l(s.note); return }
  revealed.value.push(s.id); hint.value = l(s.note); det.record(s.ok)
  if (!s.ok) mistakes.value++
  if (props.puzzle.spots.filter((x) => x.ok && revealed.value.includes(x.id)).length === need.value && !finished.value) finish()
}
const found = computed(() => kind.value === 'scene' ? props.puzzle.spots.filter((s) => s.ok && (finished.value || revealed.value.includes(s.id))).length : 0)

// torn-edge match: three candidate profiles, one equals the fragment
const edges = [[0, 9, 3, 14, 5, 12, -2, 8, 0], [0, 7, -6, 10, 15, 4, -5, 9, 0], [0, -6, 8, 2, 13, 13, 1, -4, 0]]
const path = (e) => e.map((v, i) => `${i ? 'L' : 'M'}${100 + v * 2.2} ${i * 20}`).join(' ')
const slide = ref([0, 0, 0])
const fit = (i) => { if (finished.value) return; const ok = i === props.puzzle.seedRight; det.record(ok); if (ok) { slide.value[i] = 1; finish() } else { mistakes.value++; revealed.value.push(i); slide.value[i] = 1; hint.value = t('puzzle.gap') } }
const showNote = (i) => finished.value || revealed.value.includes(i)
</script>
<template>
  <section class="pz" :class="{ paper: puzzle.paper || lab }">
    <header><h2 class="h3">{{ l(puzzle.title) }}</h2><p>{{ puzzle.ask ? l(puzzle.ask) : t('lab.ask') }}</p></header>

    <div v-if="kind === 'mark'" class="lines">
      <button v-for="(x, i) in puzzle.lines" :key="i" :aria-pressed="picked.includes(i) || (finished && x[1])" :class="{ sel: picked.includes(i) || (finished && x[1]), no: revealed.includes(i) && !x[1] }" :disabled="finished" @click="toggle(i)">
        <q-icon :name="picked.includes(i) || (finished && x[1]) ? 'flag' : 'outlined_flag'" /><span>{{ l(x[0]) }}<small v-if="showNote(i)">{{ l(x[2]) }}</small></span></button>
    </div>
    <div v-else-if="kind === 'choice'" class="lines">
      <button v-for="(x, i) in puzzle.options" :key="i" :class="{ sel: finished && x[1], no: revealed.includes(i) && !x[1] }" :disabled="finished || revealed.includes(i)" @click="choose(i)"><q-icon :name="finished && x[1] ? 'check' : revealed.includes(i) ? 'close' : 'radio_button_unchecked'" /><span>{{ l(x[0]) }}<small v-if="finished || revealed.includes(i)">{{ l(x[2]) }}</small></span></button>
    </div>
    <div v-else-if="kind === 'scene'" class="sc"><GalaScene />
      <button v-for="s in puzzle.spots" :key="s.id" class="sp" :class="{ seen: revealed.includes(s.id) || (finished && s.ok), ok: s.ok && (finished || revealed.includes(s.id)) }" :style="{ left: s.x + '%', top: s.y + '%', width: s.w + '%', height: s.h + '%' }" :aria-label="l(s.name)" @click="spot(s)" /></div>
    <div v-else class="fits">
      <button v-for="(e, i) in edges" :key="i" :disabled="finished || revealed.includes(i)" :aria-label="`${t('puzzle.binding')} ${i + 1}`" @click="fit(i)">
        <svg viewBox="0 0 220 160"><path :d="`${path(e)} L220 160 L220 0Z`" fill="#8a5f35" stroke="#4a2f16" /><path :d="`${path(edges[1])} L8 160 L8 0Z`" fill="#dcc596" stroke="#7a5a30" :style="{ transform: `translateX(${slide[i] ? 0 : -14}px)`, transition: 'transform .5s' }" /><g font-family="Vollkorn Variable, serif" font-size="11" fill="#4a2a12" :style="{ transform: `translateX(${slide[i] ? 0 : -14}px)`, transition: 'transform .5s' }"><text x="18" y="40">ΤΟΝ ΔΕ ΔΙ</text><text x="18" y="70">ΕΙΔΕΝ ΠΩ</text><text x="18" y="100">ΓΡΑΨΑΣ</text><text x="18" y="130">ΒΙΒΛΙΩ Τ</text></g></svg>{{ t('puzzle.binding') }} {{ i + 1 }}</button>
    </div>

    <p v-if="hint && !finished" class="hint" role="status">{{ hint }}</p>
    <p v-else-if="kind === 'scene' && hint" class="hint" role="status">{{ hint }}</p>
    <footer v-if="!finished"><button v-if="kind === 'mark'" class="btn main" :disabled="!picked.length" @click="check">{{ t('puzzle.check') }}</button><span class="small">{{ kind === 'scene' ? t('puzzle.found', { a: found, b: need }) : kind === 'mark' ? t('puzzle.expect', need) : '' }}</span></footer>
    <footer v-else class="dn"><strong><q-icon name="verified" /> {{ t('puzzle.solved') }}<template v-if="gained"> +{{ gained }} {{ t('xp') }}</template></strong><RefLink v-if="puzzle.learn" :kind="puzzle.learn[0]" :id="puzzle.learn[1]" /></footer>
  </section>
</template>
<style scoped>
.pz { border: 1px solid var(--rule); background: var(--panel); padding: clamp(16px, 3vw, 28px); } .pz.paper { background: var(--paper); color: var(--paperink); } .paper .h3 { color: var(--paperink); } header p { margin: 8px 0 16px; }
.lines { display: grid; gap: 4px; } .lines button { display: flex; gap: 12px; text-align: left; border: 0; border-top: 1px solid color-mix(in srgb, currentColor 18%, transparent); background: none; color: inherit; padding: 12px 8px; cursor: pointer; min-height: 48px; } .lines button:disabled { cursor: default; } .lines button:not(:disabled):hover { background: color-mix(in srgb, var(--gold) 16%, transparent); } .lines .q-icon { font-size: 22px; flex: none; margin-top: 1px; }
.lines .sel { background: color-mix(in srgb, var(--wine) 20%, transparent); } .sel .q-icon { color: #a52b47; } .body--dark .pz:not(.paper) .sel .q-icon { color: var(--winetext); } .no > span { opacity: .72; } small { display: block; font-size: .9rem; margin-top: 4px; font-style: italic; }
.sc { position: relative; aspect-ratio: 1000/620; } .sp { position: absolute; border: 2px solid transparent; background: none; cursor: pointer; } .sp:hover, .sp:focus-visible { border-color: #fff8; } .sp.seen { border-color: #ffffffaa; border-style: dashed; } .sp.ok { border: 3px solid #ff5f7c; }
.fits { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 12px; } .fits button { border: 1px solid var(--rule); background: #2a1c12; color: #efe6d2; padding: 8px 8px 10px; cursor: pointer; } .fits svg { width: 100%; display: block; }
.hint { margin: 14px 0 0; padding: 10px 14px; background: color-mix(in srgb, var(--gold) 20%, transparent); } footer { display: flex; flex-wrap: wrap; gap: 14px; align-items: center; padding-top: 16px; } .dn strong { font-weight: 600; } .paper .chip { color: var(--paperink); border-color: #0004; }
</style>
