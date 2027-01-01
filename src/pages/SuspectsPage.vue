<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { suspects, suspectMap, evidenceMap } from 'src/data/investigations'
import { useEvidenceStore } from 'src/stores/evidence'
import { useBookStore } from 'src/stores/book'
import SuspectPortrait from 'src/components/detective/SuspectPortrait.vue'
import { useL } from 'src/composables/useL'
const ev = useEvidenceStore(), book = useBookStore(), route = useRoute(), { t, l } = useL()
/** A profile opens once any collected evidence mentions the person. */
const known = computed(() => new Set(ev.list.flatMap((e) => e.relatedSuspects)))
const cur = computed(() => suspectMap[route.params.id] || suspects.find((s) => known.value.has(s.id)) || null)
const split = (ids) => ids.filter((x) => evidenceMap[x]).map((id) => ({ id, has: ev.has(id), name: l(evidenceMap[id].title), d: l(evidenceMap[id].desc) }))
const person = (id) => (id === 'benevento' ? t('sus.benevento') : l(suspectMap[id].name))
</script>
<template>
  <q-page class="wrap page">
    <header class="head"><h1>{{ t('sus.title') }}</h1><p>{{ t('sus.lead') }}</p></header>
    <div class="line"><component :is="known.has(s.id) ? 'router-link' : 'div'" v-for="s in suspects" :key="s.id" :to="`/suspects/${s.id}`" class="mug" :class="{ off: !known.has(s.id), on: cur?.id === s.id }"><SuspectPortrait :look="s.look" :name="known.has(s.id) ? l(s.name) : t('sus.unknown')" /><span>{{ known.has(s.id) ? l(s.name) : t('sus.unknown') }}</span></component></div>
    <article v-if="cur && known.has(cur.id)" class="sec cols">
      <div><h2>{{ l(cur.name) }}</h2><p class="muted">{{ l(cur.job) }}, {{ l(cur.nation) }}</p><p class="prose">{{ l(cur.background) }}</p>
        <div class="two"><section><h3>{{ t('sus.against') }}</h3><ul class="plain"><li v-for="e in split(cur.against)" :key="e.id" :class="{ muted: !e.has }"><template v-if="e.has"><strong>{{ e.name }}.</strong> {{ e.d }}</template><template v-else><q-icon name="lock" /> {{ t('sus.locked') }}</template></li></ul></section>
          <section><h3>{{ t('sus.infavour') }}</h3><ul class="plain"><li v-for="e in split(cur.infavour)" :key="e.id" :class="{ muted: !e.has }"><template v-if="e.has"><strong>{{ e.name }}.</strong> {{ e.d }}</template><template v-else><q-icon name="lock" /> {{ t('sus.locked') }}</template></li></ul></section></div>
        <p v-if="book.endings.includes('truth') || book.endings.includes('trap')" class="panel sec"><strong>{{ t('sus.truth') }}</strong> {{ l(cur.truth) }}</p></div>
      <dl class="facts"><dt>{{ t('sus.link') }}</dt><dd>{{ l(cur.link) }}</dd><dt>{{ t('sus.motive') }}</dt><dd>{{ l(cur.motive) }}</dd><dt>{{ t('sus.alibi') }}</dt><dd>{{ l(cur.alibi) }}</dd><dt>{{ t('sus.known') }}</dt><dd>{{ cur.known.map(person).join(', ') }}</dd></dl>
    </article>
    <p v-else class="sec muted">{{ t('sus.none') }} <router-link to="/book">{{ t('home.start') }}</router-link></p>
  </q-page>
</template>
<style scoped>.line { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 12px; } @media (max-width: 720px) { .line { grid-template-columns: repeat(3, minmax(0, 1fr)); } } .mug { text-decoration: none; color: var(--ink); border-bottom: 4px solid transparent; padding-bottom: 8px; line-height: 1.25; } .mug span { display: block; padding-top: 8px; } .mug.on { border-color: var(--gold); } .mug.off { color: var(--muted); } .off :deep(svg) { filter: brightness(.18) contrast(1.2); } .two { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; margin-top: 20px; } .two h3 { margin-bottom: 10px; } h2 + p { margin: 6px 0 14px; }</style>
