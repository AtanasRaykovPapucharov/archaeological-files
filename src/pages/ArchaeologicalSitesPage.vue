<script setup>
import { computed } from 'vue'
import { useSitesStore } from 'src/stores/sites'
import { periods } from 'src/data/civilizations'
import { fold } from 'src/services/search'
import RecordCard from 'src/components/common/RecordCard.vue'
import PickSelect from 'src/components/common/PickSelect.vue'
import EmptyState from 'src/components/common/EmptyState.vue'
import { useL } from 'src/composables/useL'
const st = useSitesStore(), { t, l, country } = useL(), f = st.filters
const rows = computed(() => st.all.filter((s) => (!f.q || fold(`${s.name.bg} ${s.name.en} ${l(s.region)} ${country(s.country)}`).includes(fold(f.q))) && (!f.kind || s.kind === f.kind) && (!f.country || s.country === f.country) && (!f.period || s.period === f.period)).sort((a, b) => l(a.name).localeCompare(l(b.name))))
const kinds = ['cave', 'city', 'burial', 'monument', 'site', 'wreck']
const clear = () => Object.assign(f, { q: '', kind: null, country: null, period: null })
</script>
<template>
  <q-page class="wrap page"><header class="head"><h1>{{ t('sites.title') }}</h1><p>{{ t('sites.lead', { n: st.all.length }) }}</p></header>
    <div class="fs"><q-input v-model="f.q" outlined dense debounce="120" clearable :label="t('sites.search')" @clear="f.q = ''" /><PickSelect v-model="f.country" :label="t('f.country')" :options="[...new Set(st.all.map((s) => s.country))].map((c) => [c, country(c)]).sort((a, b) => a[1].localeCompare(b[1]))" /><PickSelect v-model="f.period" :label="t('f.period')" :options="periods.filter((p) => st.all.some((s) => s.period === p.id)).map((p) => [p.id, l(p.name)])" /></div>
    <div class="chipbar mb"><button v-for="k in kinds" :key="k" class="chip" :aria-pressed="f.kind === k" @click="f.kind = f.kind === k ? null : k">{{ t(`type.${k}`) }}</button></div>
    <div v-if="rows.length" class="grid"><RecordCard :level="2" v-for="s in rows" :id="s.id" :key="s.id" kind="site" :name="s.name" :media="`s-${s.id}`" :line="`${country(s.country)}. ${l(s.date)}`" :status="s.status || 'established'" /></div>
    <EmptyState v-else :title="t('f.none')" :text="t('f.noneText')" icon="search_off"><button class="btn main" @click="clear">{{ t('f.clear') }}</button></EmptyState></q-page>
</template>
<style scoped>.fs { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr)); gap: 10px; margin-bottom: 14px; } .mb { margin-bottom: 26px; }</style>
