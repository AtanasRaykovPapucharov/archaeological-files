<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useQuasar } from 'quasar'
import { useArtefactsStore } from 'src/stores/artefacts'
import { useCollectionStore } from 'src/stores/collection'
import { useUserStore } from 'src/stores/user'
import { civMap, periods } from 'src/data/civilizations'
import { mysteries } from 'src/data/mysteries'
import { crimes } from 'src/data/crimes'
import PhotoGallery from 'src/components/common/PhotoGallery.vue'
import StatusStamp from 'src/components/common/StatusStamp.vue'
import SourceList from 'src/components/common/SourceList.vue'
import SaveButton from 'src/components/common/SaveButton.vue'
import RecordCard from 'src/components/common/RecordCard.vue'
import RefLink from 'src/components/common/RefLink.vue'
import MiniMap from 'src/components/map/MiniMap.vue'
import NotFound from 'src/components/common/NotFound.vue'
import { useL } from 'src/composables/useL'
const route = useRoute(), $q = useQuasar(), store = useArtefactsStore(), col = useCollectionStore(), { t, l, d, country, when } = useL()
const a = computed(() => store.get(route.params.id)), m = computed(() => a.value && store.museumOf(a.value))
if (a.value) useUserStore().visit('artefact', a.value.id)
const pts = computed(() => { const out = [], f = a.value.found.at; if (f && f.precision !== 'region') out.push({ ...f, kind: 'artefact', label: t('a.found') }); if (m.value) out.push({ ...m.value.at, kind: 'custody', label: t('a.now') }); return out })
const facts = computed(() => { const x = a.value; return [
  ['alt', x.alt.join(', ')], ['date', l(x.date)], ['period', l(periods.find((p) => p.id === x.period)?.name)], ['civ', x.civ && l(civMap[x.civ].name)], ['type', t(`type.${x.type}`)], ['origin', l(x.origin)], ['country', x.country && country(x.country)], ['found', `${l(x.found.place)}${x.found.at ? '' : ''}`], ['foundDate', x.found.date ? when(x.found.date) : ''], ['by', l(x.found.by)], ['material', l(x.material)], ['dim', l(x.dim)], ['weight', l(x.weight)], ['inv', x.inv]] })
const inMyst = computed(() => mysteries.filter((x) => x.img === a.value.id)), inCrime = computed(() => crimes.filter((x) => x.rel.includes(a.value.id)))
const compare = () => { col.toggleCompare(a.value.id); $q.notify({ message: t(col.compare.includes(a.value.id) ? 'cmp.added' : 'cmp.removed'), actions: [{ label: t('nav.compare'), color: 'primary', to: '/compare' }] }) }
</script>
<template>
  <NotFound v-if="!a" to="/artefacts" />
  <q-page v-else class="wrap page">
    <div class="tp"><PhotoGallery :media="a.id" :name="l(a.name)" ratio="1" />
      <div><StatusStamp :status="a.status" big /><h1>{{ l(a.name) }}</h1><p class="prose">{{ l(a.desc) }}</p>
        <div class="row2"><SaveButton :id="a.id" /><button class="btn quiet" :aria-pressed="col.compare.includes(a.id)" @click="compare"><q-icon name="compare" />{{ t(col.compare.includes(a.id) ? 'cmp.in' : 'cmp.add') }}</button></div>
        <dl class="facts sec"><dt>{{ t('a.now') }}</dt><dd><router-link v-if="m" :to="`/museums/${m.id}`">{{ l(m.name) }}, {{ l(m.city) }}</router-link><template v-else>{{ t('a.various') }}</template><div v-if="m?.notice" class="small muted">{{ l(m.notice) }}</div></dd><dt>{{ t('a.custody') }}</dt><dd>{{ t(`custody.${a.custody}`) }}</dd><dt>{{ t('a.owner') }}</dt><dd>{{ l(a.owner) }}</dd><template v-if="a.claim"><dt>{{ t('a.claim') }}</dt><dd>{{ l(a.claim) }}</dd></template><dt>{{ t('a.auth') }}</dt><dd>{{ t(`auth.${a.auth}`) }}</dd></dl></div></div>
    <div class="cols sec"><div>
      <section><h2>{{ t('a.sig') }}</h2><p class="prose">{{ l(a.sig) }}</p></section>
      <section v-if="a.debate" class="sec"><h2>{{ t('a.debate') }}</h2><p class="prose">{{ l(a.debate) }}</p></section>
      <section class="sec"><h2>{{ t('a.trail') }}</h2><ol class="trail"><li v-for="(p, i) in a.prov" :key="i"><span class="mono">{{ d(p[0]) }}</span><p>{{ l(p[1]) }}</p></li></ol><p class="small muted">{{ t('a.gaps') }}</p></section></div>
      <aside><h3>{{ t('a.data') }}</h3><dl class="facts"><template v-for="[k, v] in facts" :key="k"><template v-if="v || ['origin', 'by', 'weight', 'dim', 'inv'].includes(k)"><dt>{{ t(`a.${k}`) }}</dt><dd :class="{ muted: !v }">{{ v || t('common.notRecorded') }}</dd></template></template></dl></aside></div>
    <section class="sec"><h2>{{ t('a.journey') }}</h2><MiniMap v-if="pts.length" :points="pts" path class="mp" /><p v-if="!a.found.at || a.found.at.precision !== 'exact'" class="small muted">{{ t(`prec.${a.found.at?.precision || 'unknown'}`) }}</p><p v-if="a.found.site"><RefLink kind="site" :id="a.found.site" /></p></section>
    <section v-if="inMyst.length || inCrime.length" class="sec"><h3>{{ t('a.files') }}</h3><div class="chipbar"><RefLink v-for="x in inMyst" :key="x.id" kind="mystery" :id="x.id" /><RefLink v-for="x in inCrime" :key="x.id" kind="crime" :id="x.id" /></div></section>
    <section class="sec"><h2>{{ t('a.related') }}</h2><div class="grid"><RecordCard v-for="r in a.rel.map(store.get)" :id="r.id" :key="r.id" kind="artefact" :name="r.name" :media="r.id" :line="l(r.date)" /></div></section>
    <section class="sec"><h2>{{ t('a.sources') }}</h2><SourceList :sources="a.sources" /></section>
  </q-page>
</template>
<style scoped>
.tp { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: clamp(24px, 4vw, 56px); } @media (max-width: 800px) { .tp { grid-template-columns: minmax(0, 1fr); } } .tp h1 { margin: 16px 0 18px; } .prose { margin-bottom: 20px; }
.trail { list-style: none; padding: 0; margin: 0; } .trail li { display: grid; grid-template-columns: 130px minmax(0, 1fr); gap: 22px; position: relative; padding-bottom: 20px; } .trail li::before { content: ''; position: absolute; left: 137px; top: 9px; width: 9px; height: 9px; border-radius: 50%; background: var(--gold); } .trail li:not(:last-child)::after { content: ''; position: absolute; left: 141px; top: 18px; bottom: -9px; width: 1px; background: var(--gold); } .trail p { margin: 0 0 0 18px; } .mono { color: var(--ink2); } .mp { height: 380px; margin-bottom: 10px; } aside h3 { margin-bottom: 10px; }
</style>
