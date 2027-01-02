<script setup>
import { computed, ref } from 'vue'
import { allPhotos } from 'src/services/sources/media'
import { recordOf } from 'src/services/records'
import { routeOf } from 'src/services/links'
import { useCollectionStore } from 'src/stores/collection'
import PhotoPlate from 'src/components/common/PhotoPlate.vue'
import { useL } from 'src/composables/useL'
const { t, l } = useL(), col = useCollectionStore(), tab = ref('all'), two = ref([])
const kinds = { s: 'site', m: 'museum', c: 'crime', p: 'person', y: 'symbol' }
const slug = { 'lanse': 'lanse-aux-meadows', hieroglyph: 'hieroglyphs', gradeshnitsa: null, vermeer: 'van-meegeren' }
const all = allPhotos().filter((p) => !p.key.startsWith('x-')).map((p) => { const m = /^([smcpy])-(.+)$/.exec(p.key), kind = m ? kinds[m[1]] : 'artefact', raw = m ? m[2] : p.key, id = raw in slug ? slug[raw] : raw, rec = id && recordOf(kind, id); return { ...p, kind, id, rec, k: `${p.key}:${p.i}`, old: /1922|1923|1939|1911|1910|1824|1897|Tuts Tomb|Karel|Schliemann|Petrie|Garrod|Evans|carter|autochrome/i.test(p.title) } })
const rows = computed(() => all.filter((p) => tab.value === 'all' || (tab.value === 'old' ? p.old : tab.value === 'saved' ? col.photos.includes(p.k) : p.kind === tab.value)))
const pick = (p) => { two.value = two.value.some((x) => x.k === p.k) ? two.value.filter((x) => x.k !== p.k) : [...two.value, p].slice(-2) }
const open = (e) => { if (e.target.closest('a')) return }
</script>
<template>
  <q-page class="wrap page"><header class="head"><h1>{{ t('ph.title') }}</h1><p>{{ t('ph.lead', { n: all.length }) }}</p></header>
    <div class="chipbar"><button v-for="k in ['all', 'artefact', 'site', 'museum', 'person', 'symbol', 'crime', 'old', 'saved']" :key="k" class="chip" :aria-pressed="tab === k" @click="tab = k">{{ t(`ph.t.${k}`) }}</button></div>
    <section v-if="two.length" class="cmp sec"><div v-for="p in two" :key="p.k"><PhotoPlate :media="p.key" :index="p.i" :name="p.title" ratio="4/3" fit="contain" credit /><p>{{ p.rec ? l(p.rec.name) : p.title }}</p></div><p v-if="two.length < 2" class="muted">{{ t('ph.second') }}</p><button class="btn quiet" @click="two = []">{{ t('ph.closeCmp') }}</button></section>
    <div class="ms sec" @click="open"><figure v-for="p in rows" :key="p.k"><button :aria-pressed="two.some((x) => x.k === p.k)" :aria-label="t('ph.compare')" @click="pick(p)"><PhotoPlate :media="p.key" :index="p.i" :name="p.title" ratio="4/3" decor /></button><figcaption class="small"><router-link v-if="p.rec" :to="routeOf(p.kind, p.id)">{{ l(p.rec.name) }}</router-link><span v-else>{{ p.title }}</span><br><template v-if="p.cap">{{ l(p.cap) }}<br></template><span class="muted"><a :href="p.page" target="_blank" rel="noopener">{{ p.by || 'Wikimedia Commons' }}</a>, <a v-if="p.licUrl" :href="p.licUrl" target="_blank" rel="noopener">{{ p.lic }}</a><template v-else>{{ p.lic }}</template></span></figcaption></figure></div><p v-if="!rows.length" class="muted">{{ t('ph.none') }}</p></q-page>
</template>
<style scoped>.ms { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 200px), 1fr)); gap: 22px; } figure { margin: 0; } figure button { border: 3px solid transparent; padding: 0; width: 100%; background: none; cursor: pointer; } figure [aria-pressed=true] { border-color: var(--gold); } figcaption { padding-top: 8px; overflow-wrap: anywhere; } .cmp { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; background: var(--bg2); padding: 20px; } @media (max-width: 640px) { .cmp { grid-template-columns: 1fr; } }</style>
