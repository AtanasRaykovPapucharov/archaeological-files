<script setup>
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useArtefactsStore, materials } from 'src/stores/artefacts'
import { civMap, periods } from 'src/data/civilizations'
import { museumMap } from 'src/data/museums'
import RecordCard from 'src/components/common/RecordCard.vue'
import PickSelect from 'src/components/common/PickSelect.vue'
import SaveButton from 'src/components/common/SaveButton.vue'
import EmptyState from 'src/components/common/EmptyState.vue'
import { useL } from 'src/composables/useL'
const store = useArtefactsStore(), route = useRoute(), router = useRouter(), { t, l, join, country, locale } = useL()
const f = computed(() => store.filters)
watch(() => route.query, (q) => store.reset(Object.fromEntries(Object.entries(q).filter(([k]) => ['tag', 'type', 'civ', 'country', 'museum', 'period', 'custody', 'material'].includes(k)))), { immediate: true })
const rows = computed(() => store.filtered(locale.value))
const sorted = (a) => a.sort((x, y) => x[1].localeCompare(y[1]))
const o = computed(() => ({ type: sorted(store.options('type').map((x) => [x, t(`type.${x}`)])), civ: sorted(store.options('civ').map((x) => [x, l(civMap[x].name)])), period: periods.filter((p) => store.options('period').includes(p.id)).map((p) => [p.id, l(p.name)]), country: sorted(store.options('country').map((x) => [x, country(x)])), museum: sorted(store.options('museum').map((x) => [x, l(museumMap[x].name)])), custody: store.options('custody').map((x) => [x, t(`custody.${x}`)]), material: materials.map((x) => [x, t(`mat.${x}`)]) }))
const tags = ['bulgaria', 'thrace', 'gold', 'astronomy', 'technology', 'writing', 'restitution', 'looted', 'undeciphered', 'unexplained', 'maps', 'burial', 'shipwreck', 'forgery', 'dona']
const clear = () => { store.reset(); router.replace({ query: {} }) }
</script>
<template>
  <q-page class="wrap page">
    <header class="head"><h1>{{ t('art.title') }}</h1><p>{{ t('art.lead', { n: store.all.length }) }}</p></header>
    <div class="fs"><q-input v-model="f.q" outlined dense debounce="120" clearable :label="t('art.search')" class="sr" @clear="f.q = ''"><template #prepend><q-icon name="search" /></template></q-input>
      <PickSelect v-for="k in ['type', 'civ', 'period', 'material', 'country', 'museum', 'custody']" :key="k" v-model="f[k]" :label="t(`f.${k}`)" :options="o[k]" /><PickSelect v-model="f.sort" :label="t('f.sort')" :options="[['name', t('f.name')], ['old', t('f.old')], ['new', t('f.new')]]" @update:model-value="f.sort = $event || 'name'" /></div>
    <div class="chipbar"><button v-for="x in tags" :key="x" class="chip" :aria-pressed="f.tag === x" @click="f.tag = f.tag === x ? null : x">{{ t(`tag.${x}`) }}</button></div>
    <p class="res"><span role="status">{{ t('art.found', rows.length) }}</span> <button v-if="store.active" class="lnk" @click="clear">{{ t('f.clear') }}</button></p>
    <div v-if="rows.length" class="grid"><RecordCard :level="2" v-for="a in rows" :id="a.id" :key="a.id" kind="artefact" :name="a.name" :media="a.id" :line="join(l(a.date), a.civ && l(civMap[a.civ].name))" :status="a.status"><SaveButton :id="a.id" round /></RecordCard></div>
    <EmptyState v-else :title="t('f.none')" :text="t('f.noneText')" icon="search_off"><button class="btn main" @click="clear">{{ t('f.clear') }}</button></EmptyState>
  </q-page>
</template>
<style scoped>.fs { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 200px), 1fr)); gap: 10px; margin-bottom: 14px; } .sr { grid-column: 1 / -1; } .res { margin: 20px 0; color: var(--ink2); } .lnk { border: 0; background: none; color: var(--gold); cursor: pointer; text-decoration: underline; padding: 8px; }</style>
