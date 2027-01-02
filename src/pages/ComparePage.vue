<script setup>
import { computed } from 'vue'
import { useCollectionStore } from 'src/stores/collection'
import { artefacts, artefactMap } from 'src/data/artefacts'
import { museumMap } from 'src/data/museums'
import { civMap, periods } from 'src/data/civilizations'
import PhotoPlate from 'src/components/common/PhotoPlate.vue'
import PickSelect from 'src/components/common/PickSelect.vue'
import StatusStamp from 'src/components/common/StatusStamp.vue'
import { useL } from 'src/composables/useL'
const col = useCollectionStore(), { t, l } = useL()
if (!col.compare.length) col.compare = ['antikythera-mechanism', 'nebra-sky-disc']
const sets = [['sky', ['antikythera-mechanism', 'nebra-sky-disc', 'sun-stone']], ['faces', ['mask-agamemnon', 'tutankhamun-mask', 'sanxingdui-mask']], ['figures', ['venus-willendorf', 'dogu', 'dancing-girl']], ['silver', ['rogozen-treasure', 'gundestrup-cauldron']], ['fake', ['sun-stone', 'crystal-skull', 'ica-stones']], ['wings', ['quimbaya-airplanes', 'antikythera-mechanism']], ['unread', ['phaistos-disc', 'voynich-manuscript']]]
const opts = computed(() => artefacts.map((a) => [a.id, l(a.name)]).sort((a, b) => a[1].localeCompare(b[1])))
const items = computed(() => col.compare.map((id) => artefactMap[id]).filter(Boolean))
const set = (i, v) => { const c = [...col.compare]; if (v) { if (c.includes(v) && c[i] !== v) return; c[i] = v } else c.splice(i, 1); col.compare = c }
const rows = ['date', 'period', 'civ', 'material', 'dim', 'type', 'found', 'now', 'desc', 'sig', 'debate']
const val = (a, k) => ({ date: l(a.date), period: l(periods.find((p) => p.id === a.period)?.name), civ: a.civ ? l(civMap[a.civ].name) : '', material: l(a.material), dim: l(a.dim), type: t(`type.${a.type}`), found: l(a.found.place), now: museumMap[a.museum] ? l(museumMap[a.museum].name) : t('a.various'), desc: l(a.desc), sig: l(a.sig), debate: l(a.debate) })[k] || t('common.notRecorded')
const same = (k) => items.value.length > 1 && !['desc', 'sig', 'debate', 'dim'].includes(k) && new Set(items.value.map((a) => val(a, k))).size === 1
</script>
<template>
  <q-page class="wrap page"><header class="head"><h1>{{ t('cmp.title') }}</h1><p>{{ t('cmp.lead') }}</p></header>
    <div class="chipbar"><button v-for="[k, ids] in sets" :key="k" class="chip" @click="col.compare = [...ids]">{{ t(`cmp.set.${k}`) }}</button></div>
    <div class="tb sec" :style="{ '--n': Math.max(items.length, 1) }">
      <div class="r top"><div v-for="(a, i) in items" :key="a.id"><PickSelect :model-value="a.id" :label="`${t('cmp.object')} ${i + 1}`" :options="opts" @update:model-value="set(i, $event)" /><router-link :to="`/artefacts/${a.id}`"><PhotoPlate :media="a.id" :name="l(a.name)" ratio="1" credit /><h2 class="h3">{{ l(a.name) }}</h2></router-link><StatusStamp :status="a.status" /></div></div>
      <div v-for="k in rows" :key="k" class="r" :class="{ same: same(k) }"><h3 class="h4">{{ t(`a.${k}`) }}<small v-if="same(k)"> {{ t('cmp.same') }}</small></h3><div v-for="a in items" :key="a.id">{{ val(a, k) }}</div></div></div>
    <PickSelect v-if="items.length < 3" :model-value="null" :label="t('cmp.third')" :options="opts" class="add" @update:model-value="set(items.length, $event)" /></q-page>
</template>
<style scoped>.r { display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); gap: 24px; border-top: 1px solid var(--rule2); padding: 12px 0 14px; } .r .h4 { grid-column: 1 / -1; color: var(--gold); font-family: var(--ui); font-size: .92rem; } .top { border: 0; } .top .h3 { padding: 12px 0 6px; color: var(--ink); } .top .q-select { margin-bottom: 12px; } .top a { text-decoration: none; } .same { background: color-mix(in srgb, var(--gold) 10%, transparent); } .add { max-width: 320px; margin-top: 20px; } @media (max-width: 560px) { .r { gap: 12px; font-size: .9rem; } }</style>
