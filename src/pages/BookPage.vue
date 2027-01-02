<script setup>
import { computed, nextTick, ref } from 'vue'
import { useQuasar } from 'quasar'
import { useBookStore } from 'src/stores/book'
import { useEvidenceStore } from 'src/stores/evidence'
import { useDetectiveStore } from 'src/stores/detective'
import { useUserStore } from 'src/stores/user'
import { chapters, endings } from 'src/data/chapters'
import { puzzleMap, evidenceMap, suspects, keyEvidence } from 'src/data/investigations'
import { routeOf } from 'src/services/links'
import PhotoPlate from 'src/components/common/PhotoPlate.vue'
import PuzzleCard from 'src/components/detective/PuzzleCard.vue'
import EvidenceArt from 'src/components/detective/EvidenceArt.vue'
import SuspectPortrait from 'src/components/detective/SuspectPortrait.vue'
import DeskScene from 'src/components/story/DeskScene.vue'
import { useL } from 'src/composables/useL'

const $q = useQuasar(), book = useBookStore(), ev = useEvidenceStore(), det = useDetectiveStore(), user = useUserStore(), { t, l } = useL()
const scene = computed(() => book.current), ch = computed(() => chapters[scene.value.ch - 1])
const text = computed(() => book.textOf(scene.value)), choices = computed(() => book.choicesOf(scene.value))
const puzzle = computed(() => scene.value.puzzle && puzzleMap[scene.value.puzzle])
const ready = computed(() => !puzzle.value || det.solved(puzzle.value.id))
const noPic = ref(null), gained = ref([]), top = ref(null), accused = ref(null), proof = ref([])
const ending = computed(() => scene.value.ending && endings.find((e) => e.id === scene.value.ending))
if (!book.started) book.enter(scene.value.id)

const toast = (ids) => { gained.value = ids }
const go = (c) => {
  const run = () => { const got = book.choose(c); toast(got); if (c.note) $q.notify({ message: l(c.note), icon: 'psychology_alt' }); scrollUp() }
  if (c.confirm) $q.dialog({ title: t('book.sure'), message: l(c.confirm), cancel: t('common.cancel'), ok: t('book.sell'), persistent: true }).onOk(run); else run()
}
const scrollUp = () => nextTick(() => { window.scrollTo({ top: 0 }); top.value?.focus({ preventScroll: true }) })
const solved = () => toast(book.release(scene.value))
const toggleProof = (id) => { proof.value = proof.value.includes(id) ? proof.value.filter((x) => x !== id) : proof.value.length < 4 ? [...proof.value, id] : proof.value }
const accuse = () => { toast(book.accuse(accused.value, proof.value)); scrollUp() }
const restart = () => $q.dialog({ title: t('book.restartQ'), message: t('book.restartText'), cancel: t('common.cancel'), ok: t('book.restart') }).onOk(() => { book.restart(); book.enter('start'); gained.value = []; accused.value = null; proof.value = []; scrollUp() })
const last = computed(() => book.log.slice(-6).reverse())
</script>
<template>
  <q-page class="book">
    <div v-if="scene.img && noPic !== scene.img" class="hero"><PhotoPlate :key="scene.img" :media="scene.img" :name="l(scene.place)" ratio="auto" sizes="100vw" eager class="hp" @blank="noPic = scene.img" /></div>
    <div class="wrap lay">
      <article ref="top" tabindex="-1" :class="{ up: scene.img && noPic !== scene.img }">
        <p class="meta mono">{{ t('book.chapter') }} {{ scene.ch }}: {{ l(ch.title) }}</p>
        <h1>{{ ending ? l(ending.title) : l(scene.place) }}</h1><p class="muted dt">{{ ending ? l(scene.place) + ', ' : '' }}{{ l(scene.date) }}</p>
        <DeskScene v-if="scene.desk" class="dk" />
        <div class="prose" :style="{ fontSize: `${1.16 * user.textSize}rem` }"><p v-for="(p, i) in text" :key="scene.id + i">{{ l(p) }}</p></div>
        <blockquote v-if="scene.doc" class="doc">{{ l(scene.doc) }}</blockquote>

        <PuzzleCard v-if="puzzle" :key="puzzle.id + book.runs" :puzzle="puzzle" class="blk" @solved="solved" />
        <div v-if="gained.length" class="blk got" role="status"><h2 class="h4">{{ t('book.gained') }}</h2><div class="gl"><div v-for="g in gained" :key="g"><EvidenceArt :ev="evidenceMap[g]" /><strong>{{ l(evidenceMap[g].title) }}</strong><p class="small">{{ l(evidenceMap[g].detail) }}</p></div></div></div>

        <section v-if="scene.deduce" class="blk ded">
          <h2>{{ t('deduce.title') }}</h2><p>{{ t('deduce.who') }}</p>
          <div class="sus"><button v-for="s in suspects" :key="s.id" :aria-pressed="accused === s.id" :class="{ on: accused === s.id }" @click="accused = s.id"><SuspectPortrait :look="s.look" :name="l(s.name)" /><span>{{ l(s.name) }}</span></button></div>
          <template v-if="accused"><p>{{ t('deduce.proof', { n: proof.length }) }}</p>
            <div class="prf"><button v-for="e in ev.list" :key="e.id" class="chip" :aria-pressed="proof.includes(e.id)" @click="toggleProof(e.id)">{{ l(e.title) }}</button></div>
            <div class="row2"><button class="btn main" :disabled="proof.length < 3" @click="accuse">{{ t('deduce.say') }}</button><router-link class="btn quiet" to="/board">{{ t('deduce.board') }}</router-link></div></template>
        </section>

        <div v-if="!ready" class="small muted blk">{{ t('book.solveFirst') }}</div>
        <nav v-else-if="choices.length" class="ch blk" :aria-label="t('book.choices')"><button v-for="(c, i) in choices" :key="i" @click="go(c)"><span>{{ l(c.t) }}</span><q-icon name="chevron_right" /></button></nav>
        <section v-if="ending" class="blk end"><p>{{ t('book.endingsFound', { a: book.endings.length, b: endings.length }) }}</p>
          <ul class="plain"><li v-for="e in endings" :key="e.id"><q-icon :name="book.endings.includes(e.id) ? 'check_circle' : 'radio_button_unchecked'" /> <strong>{{ book.endings.includes(e.id) ? l(e.title) : '???' }}</strong> <span class="muted">{{ l(e.hint) }}</span></li></ul>
          <div class="row2 sec"><button class="btn main" @click="restart">{{ t('book.again') }}</button><router-link class="btn" to="/">{{ t('book.explore') }}</router-link></div></section>

        <aside v-if="scene.fact" class="fact blk"><q-icon name="verified" /><div><strong>{{ t('book.fact') }}</strong><p>{{ l(scene.fact.text) }}</p><router-link :to="routeOf(...scene.fact.to)">{{ t('book.factMore') }}</router-link></div></aside>
      </article>
      <aside class="side">
        <h2 class="h3">{{ t('book.chapters') }}</h2><ol><li v-for="c in chapters" :key="c.n" :class="{ now: c.n === scene.ch, later: c.n > scene.ch }"><span class="mono">{{ c.n }}</span>{{ c.n <= scene.ch ? l(c.title) : '…' }}</li></ol>
        <p class="small">{{ t('book.evidence', { a: ev.items.length, b: Object.keys(evidenceMap).length }) }}<br>{{ t('book.key', { a: ev.items.filter((x) => keyEvidence.includes(x)).length }) }}</p>
        <div class="lk"><router-link to="/case">{{ t('nav.case') }}</router-link><router-link to="/board">{{ t('nav.board') }}</router-link><router-link to="/suspects">{{ t('nav.suspects') }}</router-link></div>
        <template v-if="last.length"><h3 class="h4">{{ t('book.decisions') }}</h3><ul class="plain small"><li v-for="(x, i) in last" :key="i">{{ x.text ? l(x.text) : `${t('deduce.accused')}: ${l(suspects.find((s) => s.id === x.accused)?.name)}` }}</li></ul></template>
        <div class="row2 ts"><span class="small muted">{{ t('book.size') }}</span><button v-for="s in [1, 1.15, 1.3]" :key="s" class="chip" :aria-pressed="user.textSize === s" :aria-label="`${t('book.size')} ${s}`" @click="user.textSize = s"><span :style="{ fontSize: s + 'em' }">А</span></button></div>
        <button class="btn quiet" @click="restart"><q-icon name="restart_alt" />{{ t('book.restart') }}</button><p class="small muted fic">{{ t('book.fiction') }}</p>
      </aside>
    </div>
  </q-page>
</template>
<style scoped>
.hero { height: min(46vh, 440px); position: relative; overflow: hidden; } .hp, .hp :deep(.frame) { height: 100%; } .hero::after { content: ''; position: absolute; inset: 0; background: linear-gradient(transparent 30%, var(--bg)); pointer-events: none; }
.lay { display: grid; grid-template-columns: minmax(0, 1fr) 270px; gap: clamp(28px, 5vw, 72px); padding-block: 36px 80px; } @media (max-width: 960px) { .lay { grid-template-columns: minmax(0, 1fr); } }
article { outline: 0; max-width: 760px; } .up { margin-top: -96px; position: relative; } .meta { color: var(--gold); margin-bottom: 10px; } .dt { margin: 8px 0 26px; } .blk { margin-top: 30px; } .dk { margin: 0 0 26px; }
.prose p { animation: in .5s both; } .prose p:nth-child(2) { animation-delay: .12s; } .prose p:nth-child(3) { animation-delay: .24s; } @keyframes in { from { opacity: 0; } }
.doc { margin: 24px 0 0; background: var(--paper); color: #4b2f17; font: italic 1.3rem/1.5 var(--prose); padding: 26px 30px; transform: rotate(-.6deg); }
.ch { display: grid; gap: 10px; } .ch button { display: flex; justify-content: space-between; align-items: center; gap: 14px; text-align: left; min-height: 56px; padding: 12px 18px; border: 1px solid var(--gold); background: transparent; color: var(--ink); font-family: var(--prose); font-size: 1.12rem; line-height: 1.35; cursor: pointer; border-radius: 2px; } .ch button:hover { background: var(--gold); color: var(--goldink); }
.got { background: var(--bg2); padding: 18px; } .gl { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 16px; margin-top: 12px; } .gl strong { display: block; padding-top: 8px; line-height: 1.25; } .gl p { margin: 4px 0 0; color: var(--ink2); }
.fact { display: flex; gap: 14px; border: 1px solid var(--rule2); padding: 16px 18px; } .fact .q-icon { color: #6fa37c; font-size: 24px; } .fact p { margin: 4px 0 6px; }
.sus { display: grid; grid-template-columns: repeat(auto-fill, minmax(104px, 1fr)); gap: 10px; margin-bottom: 20px; } .sus button { border: 3px solid transparent; background: var(--panel); color: var(--ink); padding: 0 0 8px; cursor: pointer; font-size: .88rem; line-height: 1.2; } .sus span { display: block; padding: 8px 6px 0; } .sus .on { border-color: var(--wine); background: var(--wine); color: #fff; } .prf { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 18px; } .ded h2 { margin-bottom: 8px; }
.side { align-self: start; position: sticky; top: 90px; } @media (max-width: 960px) { .side { position: static; border-top: 1px solid var(--rule); padding-top: 24px; } } ol { list-style: none; padding: 0; margin: 12px 0 18px; } ol li { display: flex; gap: 12px; padding: 5px 0; color: var(--ink2); } .now { color: var(--gold); font-weight: 600; } .later { color: var(--muted); } .lk { display: grid; gap: 6px; margin-bottom: 20px; } .side .h4 { margin-bottom: 8px; } .ts { margin: 20px 0 14px; } .fic { margin-top: 16px; }
.end li { display: flex; gap: 8px; flex-wrap: wrap; }
</style>
