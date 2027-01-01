<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useSitesStore } from 'src/stores/sites'
import { useUserStore } from 'src/stores/user'
import { civMap, periods } from 'src/data/civilizations'
import { mysteries } from 'src/data/mysteries'
import { people } from 'src/data/people'
import PhotoGallery from 'src/components/common/PhotoGallery.vue'
import StatusStamp from 'src/components/common/StatusStamp.vue'
import SourceList from 'src/components/common/SourceList.vue'
import RecordCard from 'src/components/common/RecordCard.vue'
import RefLink from 'src/components/common/RefLink.vue'
import MiniMap from 'src/components/map/MiniMap.vue'
import NotFound from 'src/components/common/NotFound.vue'
import { useL } from 'src/composables/useL'
const route = useRoute(), st = useSitesStore(), { t, l, country } = useL()
const s = computed(() => st.get(route.params.id)); if (s.value) useUserStore().visit('site', s.value.id)
const near = computed(() => st.nearby(s.value)), arts = computed(() => st.artefactsFrom(s.value))
const pts = computed(() => [...near.value.filter((n) => n.km < 1500).map((n) => ({ ...n.at, kind: 'site' })), { ...s.value.at, kind: s.value.kind === 'cave' ? 'cave' : s.value.kind === 'wreck' ? 'wreck' : 'lost', label: l(s.value.name) }])
const myst = computed(() => mysteries.filter((m) => m.img === `s-${s.value.id}`)), ppl = computed(() => people.filter((p) => p.rel === s.value.id))
</script>
<template>
  <NotFound v-if="!s" to="/sites" />
  <q-page v-else class="wrap page">
    <div class="tp"><PhotoGallery :media="`s-${s.id}`" :name="l(s.name)" ratio="4/3" fit="cover" /><div><StatusStamp :status="s.status || 'established'" big /><h1>{{ l(s.name) }}</h1><p class="prose">{{ l(s.desc) }}</p><router-link class="btn" :to="`/map?focus=site:${s.id}`"><q-icon name="public" />{{ t('sites.onMap') }}</router-link></div></div>
    <div class="cols sec"><section><h2>{{ t('sites.history') }}</h2><p class="prose">{{ l(s.hist) }}</p><div class="chipbar"><RefLink v-for="m in myst" :key="m.id" kind="mystery" :id="m.id" /><RefLink v-for="p in ppl" :key="p.id" kind="person" :id="p.id" /></div></section>
      <dl class="facts"><dt>{{ t('a.country') }}</dt><dd>{{ country(s.country) }}</dd><dt>{{ t('sites.region') }}</dt><dd>{{ l(s.region) }}</dd><dt>{{ t('a.date') }}</dt><dd>{{ l(s.date) }}</dd><dt>{{ t('a.period') }}</dt><dd>{{ l(periods.find((p) => p.id === s.period).name) }}</dd><dt>{{ t('a.civ') }}</dt><dd><router-link v-if="civMap[s.civ]?.full" :to="`/civilizations/${s.civ}`">{{ l(civMap[s.civ].name) }}</router-link><template v-else>{{ l(civMap[s.civ].name) }}</template></dd><dt>{{ t('sites.coords') }}</dt><dd class="mono">{{ s.at.lat.toFixed(s.at.precision === 'exact' ? 3 : 1) }}, {{ s.at.lng.toFixed(s.at.precision === 'exact' ? 3 : 1) }}<div v-if="s.at.precision !== 'exact'" class="small muted">{{ t(`prec.${s.at.precision}`) }}</div></dd></dl></div>
    <MiniMap :points="pts" :center="[s.at.lng, s.at.lat]" :zoom="4" class="mp sec" />
    <section v-if="arts.length" class="sec"><h2>{{ t('sites.finds') }}</h2><div class="grid"><RecordCard v-for="a in arts" :id="a.id" :key="a.id" kind="artefact" :name="a.name" :media="a.id" :line="l(a.date)" /></div></section>
    <section class="sec"><h2>{{ t('sites.near') }}</h2><div class="grid"><RecordCard v-for="n in near" :id="n.id" :key="n.id" kind="site" :name="n.name" :media="`s-${n.id}`" :line="`${Math.round(n.km)} ${t('map.km')}`" /></div></section>
    <section class="sec"><h2>{{ t('a.sources') }}</h2><SourceList :sources="s.sources" /></section></q-page>
</template>
<style scoped>.tp { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: clamp(24px, 4vw, 56px); align-items: center; } @media (max-width: 800px) { .tp { grid-template-columns: minmax(0, 1fr); } } .tp h1 { margin: 16px 0 18px; } .mp { height: 380px; }</style>
