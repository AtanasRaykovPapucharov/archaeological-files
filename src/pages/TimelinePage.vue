<script setup>
import { computed, ref } from 'vue'
import { timeline } from 'src/data/timeline'
import { periods } from 'src/data/civilizations'
import { routeOf } from 'src/services/links'
import { recordOf } from 'src/services/records'
import PhotoPlate from 'src/components/common/PhotoPlate.vue'
import { useL } from 'src/composables/useL'
const { t, l, year } = useL(), kind = ref(null), era = ref(null), rail = ref(null)
const rows = computed(() => timeline.filter((x) => (!kind.value || x.kind === kind.value) && (!era.value || x.era === era.value)))
const groups = computed(() => periods.map((p) => [p, rows.value.filter((r) => r.era === p.id)]).filter((g) => g[1].length))
const media = ([k, id]) => (k === 'site' ? `s-${id}` : k === 'museum' ? `m-${id}` : k === 'symbol' ? 'rosetta-stone' : k === 'crime' ? recordOf(k, id).img : k === 'article' ? null : id)
const total = timeline.length
const move = (d) => rail.value.scrollBy({ left: d * rail.value.clientWidth * 0.8, behavior: 'smooth' })
</script>
<template>
  <q-page class="page"><div class="wrap"><header class="head"><h1>{{ t('tl.title') }}</h1><p>{{ t('tl.lead') }}</p></header>
    <div class="ov" role="group" :aria-label="t('tl.eras')"><button v-for="p in periods" :key="p.id" :aria-pressed="era === p.id" :class="{ on: era === p.id }" :style="{ flexGrow: 1 + timeline.filter((x) => x.era === p.id).length / total * 9 }" @click="era = era === p.id ? null : p.id"><strong>{{ l(p.name) }}</strong><small>{{ year(p.from) }}</small></button></div>
    <div class="row2"><button v-for="k in [null, 'history', 'discovery']" :key="k" class="chip" :aria-pressed="kind === k" @click="kind = k">{{ t(`tl.k.${k || 'all'}`) }}</button><span class="sp" /><button class="chip" :aria-label="t('tour.prev')" @click="move(-1)"><q-icon name="chevron_left" /></button><button class="chip" :aria-label="t('tour.next')" @click="move(1)"><q-icon name="chevron_right" /></button></div></div>
    <div ref="rail" class="rail" tabindex="0" role="region" :aria-label="t('tl.title')"><section v-for="[p, list] in groups" :key="p.id"><h2>{{ l(p.name) }}</h2><div class="ev"><router-link v-for="x in list" :key="x.id" :to="routeOf(...x.link)" :class="x.kind"><span class="y">{{ year(x.year) }}</span><i /><PhotoPlate :media="media(x.link) || 'none'" :name="l(x.text)" ratio="4/3" sizes="210px" decor /><p>{{ l(x.text) }}</p></router-link></div></section></div>
    <p class="wrap small muted sec">{{ t('tl.note') }}</p></q-page>
</template>
<style scoped>.ov { display: flex; gap: 2px; margin-bottom: 18px; } .ov button { flex: 1 1 0; min-width: 0; border: 0; background: var(--panel); color: var(--ink); padding: 12px 8px; text-align: left; cursor: pointer; border-top: 4px solid var(--bronze); overflow: hidden; } .ov button:hover, .ov .on { background: var(--gold); color: var(--goldink); } .ov strong { display: block; font-weight: 500; line-height: 1.2; font-size: .9rem; } .ov button { min-width: max-content; } .ov small { opacity: .8; } @media (max-width: 900px) { .ov { flex-wrap: wrap; } .ov button { flex: 1 1 30%; } } .sp { margin-left: auto; }
.rail { display: flex; gap: 0; overflow-x: auto; padding: 30px var(--gutter) 24px; background: var(--bg2); margin-top: 20px; } .rail section { flex: none; padding-right: 50px; } .rail h2 { position: sticky; left: 0; width: max-content; font-size: 1.6rem; margin-bottom: 20px; } .ev { display: flex; gap: 22px; } .ev a { width: 210px; text-decoration: none; color: var(--ink); } .ev .y { font: 400 1.2rem var(--display); color: var(--gold); white-space: nowrap; } .ev i { display: block; height: 15px; margin: 8px -22px 16px 0; border-top: 2px solid var(--rule); position: relative; } .ev i::before { content: ''; position: absolute; top: -7px; width: 12px; height: 12px; border-radius: 50%; background: var(--gold); } .ev .discovery i::before { background: var(--winetext); border-radius: 0; rotate: 45deg; } .ev p { margin: 10px 0 0; line-height: 1.35; } .ev a:hover p { color: var(--gold); }</style>
