<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { civilizations, civMap } from 'src/data/civilizations'
import { artefacts } from 'src/data/artefacts'
import { sites } from 'src/data/archaeological-sites'
import { museumMap } from 'src/data/museums'
import RecordCard from 'src/components/common/RecordCard.vue'
import RefLink from 'src/components/common/RefLink.vue'
import MiniMap from 'src/components/map/MiniMap.vue'
import { useL } from 'src/composables/useL'
const route = useRoute(), { t, l, year } = useL(), full = civilizations.filter((c) => c.full)
const c = computed(() => (civMap[route.params.id]?.full ? civMap[route.params.id] : full[4]))
const arts = computed(() => artefacts.filter((a) => a.civ === c.value.id)), sts = computed(() => sites.filter((s) => s.civ === c.value.id)), mus = computed(() => [...new Set(arts.value.map((a) => a.museum).filter(Boolean))])
const lo = -4000, hi = 1700, pc = (y) => Math.max(0, Math.min(100, ((y - lo) / (hi - lo)) * 100))
const pts = computed(() => sts.value.map((s) => ({ ...s.at, kind: 'site' })))
</script>
<template>
  <q-page class="wrap page"><header class="head"><h1>{{ t('civ.title') }}</h1><p>{{ t('civ.lead') }}</p></header>
    <nav class="bars" :aria-label="t('civ.title')"><router-link v-for="x in full" :key="x.id" :to="`/civilizations/${x.id}`" :class="{ on: x.id === c.id }"><span>{{ l(x.name) }}</span><i><b :style="{ left: pc(x.from) + '%', width: Math.max(1.5, pc(x.to) - pc(x.from)) + '%' }" /></i></router-link><div class="ax"><span /><i><em v-for="y in [-4000, -2000, 0, 1500]" :key="y" :style="{ left: pc(y) + '%' }">{{ y ? year(y) : '1' }}</em></i></div></nav>
    <article class="sec"><div class="cols"><div><h2 class="bigt">{{ l(c.name) }}</h2><p class="gd">{{ year(c.from) }} – {{ year(c.to) }}</p><p class="prose">{{ l(c.desc) }}</p></div><dl class="facts"><dt>{{ t('civ.ach') }}</dt><dd>{{ l(c.ach) }}</dd><dt>{{ t('civ.people') }}</dt><dd>{{ l(c.people) }}</dd><dt>{{ t('nav.sites') }}</dt><dd>{{ sts.length }}</dd><dt>{{ t('nav.artefacts') }}</dt><dd>{{ arts.length }}</dd></dl></div>
      <MiniMap :key="c.id" :points="pts" :box="c.box" class="mp sec" /><p class="small muted">{{ t('civ.extent') }}</p>
      <section v-if="arts.length" class="sec"><h3>{{ t('nav.artefacts') }}</h3><div class="grid"><RecordCard v-for="a in arts" :id="a.id" :key="a.id" kind="artefact" :name="a.name" :media="a.id" :line="l(a.date)" /></div></section>
      <section v-if="sts.length" class="sec"><h3>{{ t('nav.sites') }}</h3><div class="grid"><RecordCard v-for="s in sts" :id="s.id" :key="s.id" kind="site" :name="s.name" :media="`s-${s.id}`" :line="l(s.date)" /></div></section>
      <section v-if="mus.length" class="sec"><h3>{{ t('civ.museums') }}</h3><div class="chipbar"><RefLink v-for="m in mus" :key="m" kind="museum" :id="m" /></div></section><p v-if="!arts.length && !sts.length" class="muted sec">{{ t('civ.empty') }}</p></article></q-page>
</template>
<style scoped>.bars a, .ax { display: grid; grid-template-columns: 220px minmax(0, 1fr); gap: 16px; align-items: center; min-height: 34px; text-decoration: none; color: var(--ink2); } .bars i { position: relative; height: 16px; background: var(--rule2); } .bars b { position: absolute; top: 0; bottom: 0; background: var(--bronze); } .bars a:hover, .bars .on { color: var(--gold); } .bars a:hover b, .on b { background: var(--gold); } .ax i { background: none; } .ax em { position: absolute; font-style: normal; font-size: .82rem; color: var(--muted); transform: translateX(-50%); white-space: nowrap; } .ax em:first-child { transform: none; } @media (max-width: 640px) { .bars a, .ax { grid-template-columns: 130px minmax(0, 1fr); font-size: .88rem; min-height: 44px; line-height: 1.15; } .ax em:nth-child(2) { display: none; } } .bigt { font-size: clamp(2rem, 5vw, 3.2rem); } .gd { color: var(--gold); margin: 8px 0 14px; } .mp { height: 400px; } section h3 { margin-bottom: 14px; }</style>
