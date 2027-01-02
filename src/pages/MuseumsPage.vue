<script setup>
import { computed } from 'vue'
import { useMuseumsStore } from 'src/stores/museums'
import { fold } from 'src/services/search'
import RecordCard from 'src/components/common/RecordCard.vue'
import PickSelect from 'src/components/common/PickSelect.vue'
import MiniMap from 'src/components/map/MiniMap.vue'
import { useL } from 'src/composables/useL'
const st = useMuseumsStore(), { t, l, country } = useL(), f = st.filters
const hit = (m) => (!f.q || fold(`${m.name.bg} ${m.name.en} ${m.city.bg} ${m.city.en}`).includes(fold(f.q))) && (!f.country || m.country === f.country)
const full = computed(() => st.all.filter((m) => !m.brief && hit(m))), brief = computed(() => st.all.filter((m) => m.brief && hit(m)))
const pts = computed(() => [...full.value, ...brief.value].map((m) => ({ ...m.at, kind: 'museum' })))
</script>
<template>
  <q-page class="wrap page"><header class="head"><h1>{{ t('mus.title') }}</h1><p>{{ t('mus.lead') }}</p></header>
    <div class="fs"><q-input v-model="f.q" outlined dense debounce="120" clearable :label="t('mus.search')" @clear="f.q = ''" /><PickSelect v-model="f.country" :label="t('f.country')" :options="[...new Set(st.all.map((s) => s.country))].map((c) => [c, country(c)]).sort((a, b) => a[1].localeCompare(b[1]))" /></div>
    <MiniMap :points="pts" class="mp" />
    <div class="grid sec"><RecordCard :level="2" v-for="m in full" :id="m.id" :key="m.id" kind="museum" :name="m.name" :media="`m-${m.id}`" :line="`${l(m.city)}, ${country(m.country)}`"><span class="small muted">{{ t('mus.holds', st.holdings(m.id).length) }}</span></RecordCard></div>
    <section v-if="brief.length" class="sec"><h2>{{ t('mus.brief') }}</h2><ul class="plain br"><li v-for="m in brief" :key="m.id"><router-link :to="`/museums/${m.id}`">{{ l(m.name) }}</router-link> <span class="muted">{{ l(m.city) }}, {{ country(m.country) }}</span></li></ul></section>
    <section class="sec panel cu"><h2>{{ t('mus.custodyT') }}</h2><dl class="facts"><template v-for="k in ['owned', 'claim', 'disputed', 'various', 'private', 'unknown']" :key="k"><dt>{{ t(`custody.${k}`) }}</dt><dd>{{ t(`custodyd.${k}`) }} <router-link :to="`/artefacts?custody=${k}`">{{ t('mus.see') }}</router-link></dd></template><dt>{{ t('custody.loan') }}</dt><dd>{{ t('custodyd.loan') }}</dd></dl></section></q-page>
</template>
<style scoped>.fs { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr)); gap: 10px; margin-bottom: 18px; } .mp { height: 320px; } .br { columns: 2 300px; } .cu h2 { margin-bottom: 14px; }</style>
