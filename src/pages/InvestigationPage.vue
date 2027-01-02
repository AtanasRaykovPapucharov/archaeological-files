<script setup>
import { computed, ref } from 'vue'
import { useQuasar } from 'quasar'
import { useDetectiveStore } from 'src/stores/detective'
import { useEvidenceStore } from 'src/stores/evidence'
import { useBookStore } from 'src/stores/book'
import { cases, evidenceMap, evidence, suspects, suspectMap, witnesses, puzzles } from 'src/data/investigations'
import EvidenceArt from 'src/components/detective/EvidenceArt.vue'
import EmptyState from 'src/components/common/EmptyState.vue'
import PickSelect from 'src/components/common/PickSelect.vue'
import RefLink from 'src/components/common/RefLink.vue'
import { useL } from 'src/composables/useL'
const $q = useQuasar(), det = useDetectiveStore(), ev = useEvidenceStore(), book = useBookStore(), { t, l, join, date } = useL()
const tab = ref('files'), tabs = ['files', 'evidence', 'witnesses', 'compare', 'theory']
const files = computed(() => cases.map((c) => ({ ...c, state: det.caseState(c) })))
const open = ref(null), obs = ref(''), type = ref(null)
const show = (e) => { open.value = e; obs.value = det.observations[e.id] || '' }
const saveObs = () => { det.observe(open.value.id, obs.value); $q.notify({ message: t('case.obsSaved'), icon: 'edit_note' }) }
const types = computed(() => [...new Set(ev.list.map((e) => e.type))].map((x) => [x, t(`evtype.${x}`)]))
const shown = computed(() => ev.list.filter((e) => !type.value || e.type === type.value))
const a = ref(null), b = ref(null)
const evOpts = computed(() => ev.list.map((e) => [e.id, l(e.title)]))
/** Pairs whose contradiction or agreement the case confirms. */
const pairs = [
  ['arno-statement', 'report-1941', 'num'], ['certificate', 'diary', 'spelling'], ['statement-nico', 'ticket', 'nico'], ['gala-photo', 'workbook', 'alibi'], ['lab-report', 'diary', 'numbers'], ['postmark', 'note', 'post'], ['auction-1974', 'report-1941', 'auction'], ['tag', 'ink-number', 'tag'], ['receipt', 'freeport-list', 'address'], ['loan-log', 'postmark', 'ingrid']
]
const verdict = computed(() => { if (!a.value || !b.value || a.value === b.value) return null; const p = pairs.find(([x, y]) => (x === a.value && y === b.value) || (x === b.value && y === a.value)); return p ? { hit: true, text: t(`pair.${p[2]}`) } : { hit: false, text: t('pair.none') } })
const knownWitness = computed(() => witnesses.filter((w) => ev.has(w.needs)))
const who = ref(null), why = ref('')
const addTheory = () => { if (!who.value || why.value.trim().length < 5) return $q.notify({ message: t('case.theoryInvalid'), icon: 'error_outline' }); det.addHypothesis({ who: who.value, text: why.value.trim(), support: ev.list.filter((e) => e.relatedSuspects.includes(who.value)).map((e) => e.id) }); why.value = ''; who.value = null }
const solvedPuzzles = computed(() => puzzles.filter((p) => det.solved(p.id)))
</script>
<template>
  <q-page class="wrap page">
    <header class="head"><h1>{{ t('case.title') }}</h1><p>{{ t('case.lead') }}</p></header>
    <div class="row2"><div class="chipbar" role="tablist" :aria-label="t('case.title')"><button v-for="x in tabs" :key="x" role="tab" class="chip" :aria-selected="tab === x" @click="tab = x">{{ t(`case.tab.${x}`) }}</button></div><router-link class="chip" to="/board"><q-icon name="hub" />{{ t('nav.board') }}</router-link></div>

    <section v-if="tab === 'files'" class="sec files">
      <article v-for="c in files" :key="c.id" class="file">
        <div class="tabb mono">{{ t('case.no') }} {{ c.id }}</div>
        <div class="in"><h2>{{ l(c.title) }}</h2><p class="mono st">{{ t(`case.status.${c.state.status}`) }}</p>
          <template v-if="c.state.status !== 'sealed'">
            <dl class="facts"><dt>{{ t('case.place') }}</dt><dd>{{ l(c.place) }}</dd><dt>{{ t('case.first') }}</dt><dd>{{ l(c.first) }}</dd><dt>{{ t('case.object') }}</dt><dd>{{ l(c.object) }}</dd>
              <dt>{{ t('case.suspects') }}</dt><dd>{{ c.suspects.map((s) => l(suspectMap[s].name)).join(', ') }}</dd><dt>{{ t('case.evidence') }}</dt><dd>{{ c.clues.filter((x) => ev.has(x)).length }} / {{ c.clues.length }}</dd><dt>{{ t('case.background') }}</dt><dd>{{ l(c.background) }}</dd></dl>
            <h3>{{ t('case.questions') }}</h3><ul class="plain qs"><li v-for="(q, i) in c.state.open" :key="i"><q-icon :name="q.a ? 'task_alt' : 'help_outline'" /><div><strong>{{ l(q.q) }}</strong><br><span :class="{ muted: !q.a }">{{ q.a ? l(q.a) : t('case.unanswered') }}</span></div></li></ul></template>
          <p v-else class="muted">{{ t('case.sealedText') }}</p></div>
      </article>
      <router-link class="btn main" to="/book">{{ t(book.visited.length > 1 ? 'home.continue' : 'home.start') }}</router-link>
    </section>

    <section v-else-if="tab === 'evidence'" class="sec">
      <EmptyState v-if="!ev.list.length" :title="t('case.noEv')" :text="t('case.noEvText')"><router-link class="btn main" to="/book">{{ t('home.start') }}</router-link></EmptyState>
      <template v-else><div class="chipbar mb"><button class="chip" :aria-pressed="!type" @click="type = null">{{ t('common.all') }}</button><button v-for="[k, n] in types" :key="k" class="chip" :aria-pressed="type === k" @click="type = k">{{ n }}</button></div>
        <div class="grid"><button v-for="e in shown" :key="e.id" class="evc" @click="show(e)"><EvidenceArt :ev="e" /><strong>{{ l(e.title) }}</strong><span class="small muted">{{ l(e.source) }}</span><span v-if="det.observations[e.id]" class="small ob"><q-icon name="edit_note" /> {{ det.observations[e.id] }}</span></button></div>
        <p class="muted sec">{{ t('case.left', { n: evidence.length - ev.list.length }) }}</p></template>
    </section>

    <section v-else-if="tab === 'witnesses'" class="sec">
      <EmptyState v-if="!knownWitness.length" :title="t('case.noWit')" :text="t('case.noWitText')" icon="record_voice_over" />
      <div v-else class="wit"><article v-for="w in knownWitness" :key="w.id" class="panel"><h3>{{ l(w.name) }}</h3><p class="prose">{{ l(w.says) }}</p><p><q-icon :name="w.reliable ? 'verified' : 'report_gmailerrorred'" /> <strong>{{ t(w.reliable ? 'case.reliable' : 'case.unreliable') }}</strong> {{ l(w.check) }}</p></article></div>
    </section>

    <section v-else-if="tab === 'compare'" class="sec">
      <p class="ld">{{ t('case.compareLead') }}</p>
      <div class="cmp"><div><PickSelect v-model="a" :label="t('case.first1')" :options="evOpts" /><template v-if="a"><EvidenceArt :ev="evidenceMap[a]" /><p>{{ l(evidenceMap[a].desc) }}</p><p class="muted">{{ l(evidenceMap[a].detail) }}</p></template></div><div><PickSelect v-model="b" :label="t('case.second')" :options="evOpts" /><template v-if="b"><EvidenceArt :ev="evidenceMap[b]" /><p>{{ l(evidenceMap[b].desc) }}</p><p class="muted">{{ l(evidenceMap[b].detail) }}</p></template></div></div>
      <p v-if="verdict" class="vd" :class="{ hit: verdict.hit }" role="status"><q-icon :name="verdict.hit ? 'bolt' : 'drag_handle'" /> {{ verdict.text }}</p>
      <p v-if="!ev.list.length" class="muted">{{ t('case.noEvText') }}</p>
    </section>

    <section v-else class="sec cols">
      <div><h2>{{ t('case.theories') }}</h2><p v-if="!det.hypotheses.length" class="muted">{{ t('case.noTheory') }}</p>
        <article v-for="h in det.hypotheses" :key="h.id" class="panel th"><h3>{{ l(suspectMap[h.who].name) }}</h3><p>{{ h.text }}</p><p class="small muted">{{ join(date(h.at), t('case.support')) }}: {{ h.support.map((x) => l(evidenceMap[x].title)).join(', ') || t('common.none') }}</p><button class="btn quiet" @click="det.removeHypothesis(h.id)">{{ t('common.delete') }}</button></article>
        <template v-if="solvedPuzzles.length"><h3 class="sec">{{ t('case.learned') }}</h3><div class="chipbar"><RefLink v-for="p in solvedPuzzles" :key="p.id" :kind="p.learn[0]" :id="p.learn[1]" /></div></template></div>
      <form class="panel" @submit.prevent="addTheory"><h3>{{ t('case.newTheory') }}</h3><PickSelect v-model="who" :label="t('case.suspect')" :options="suspects.map((s) => [s.id, l(s.name)])" /><q-input v-model="why" outlined autogrow type="textarea" :label="t('case.why')" maxlength="600" /><button type="button" class="btn main" @click="addTheory">{{ t('case.addTheory') }}</button></form>
    </section>

    <q-dialog :model-value="!!open" @update:model-value="open = null"><q-card v-if="open" class="ed"><EvidenceArt :ev="open" /><div><h3>{{ l(open.title) }}</h3><p class="small muted">{{ l(open.source) }}, {{ t(`evtype.${open.type}`) }}</p><p>{{ l(open.desc) }}</p><p>{{ l(open.detail) }}</p>
      <div class="chipbar"><router-link v-for="s in open.relatedSuspects" :key="s" class="chip" :to="`/suspects/${s}`"><q-icon name="person" />{{ l(suspectMap[s].name) }}</router-link><RefLink v-for="x in open.relatedArtefacts" :key="x" kind="artefact" :id="x" /></div>
      <q-input v-model="obs" outlined autogrow type="textarea" :label="t('case.obs')" class="ob2" maxlength="400" /><div class="row2"><button class="btn main" @click="saveObs">{{ t('common.save') }}</button><button class="btn quiet" @click="open = null">{{ t('common.close') }}</button></div></div></q-card></q-dialog>
  </q-page>
</template>
<style scoped>
.files { display: grid; gap: 30px; justify-items: start; } .file { width: 100%; } .tabb { display: inline-block; background: #c9ad78; color: #2a2013; padding: 7px 20px 5px; border-radius: 6px 14px 0 0; } .in { background: var(--panel); border-top: 5px solid #c9ad78; padding: clamp(18px, 3vw, 32px); display: grid; gap: 14px; } .in > h3 { margin-top: 8px; } .st { color: var(--gold); margin: 0; } .qs li { display: flex; gap: 12px; } .qs .q-icon { color: var(--gold); font-size: 24px; }
.mb { margin-bottom: 20px; } .evc { text-align: left; border: 0; background: none; color: var(--ink); padding: 0; cursor: pointer; display: grid; gap: 4px; align-content: start; } .evc strong { margin-top: 8px; } .evc:hover strong { color: var(--gold); } .ob { font-style: italic; }
.wit { display: grid; gap: 18px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); } .wit h3 { margin-bottom: 10px; } .ld { max-width: 64ch; } .cmp { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; } @media (max-width: 640px) { .cmp { grid-template-columns: 1fr; } } .cmp .ea { margin: 14px 0; }
.vd { margin-top: 18px; padding: 16px 18px; border: 1px solid var(--rule); font-size: 1.05rem; } .vd.hit { background: var(--wine); color: #fff; } .th { margin: 14px 0; } form { display: grid; gap: 14px; align-content: start; }
.ed { width: 840px; max-width: 94vw; padding: 24px; display: grid; grid-template-columns: 1fr 1.1fr; gap: 24px; align-items: start; } @media (max-width: 680px) { .ed { grid-template-columns: 1fr; } } .ob2 { margin: 16px 0; }
</style>
