<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useMuseumsStore } from 'src/stores/museums'
import { useUserStore } from 'src/stores/user'
import PhotoGallery from 'src/components/common/PhotoGallery.vue'
import RecordCard from 'src/components/common/RecordCard.vue'
import MiniMap from 'src/components/map/MiniMap.vue'
import NotFound from 'src/components/common/NotFound.vue'
import { useL } from 'src/composables/useL'
const route = useRoute(), st = useMuseumsStore(), { t, l, country } = useL()
const m = computed(() => st.get(route.params.id)); if (m.value) useUserStore().visit('museum', m.value.id)
const items = computed(() => st.holdings(m.value.id))
</script>
<template>
  <NotFound v-if="!m" to="/museums" />
  <q-page v-else class="wrap page">
    <div class="tp"><PhotoGallery v-if="!m.brief" :media="`m-${m.id}`" :name="l(m.name)" ratio="4/3" fit="cover" /><div><p class="muted">{{ l(m.city) }}, {{ country(m.country) }}</p><h1>{{ l(m.name) }}</h1><p v-if="m.notice" class="nt"><q-icon name="event" /> {{ l(m.notice) }}</p><p class="prose">{{ l(m.desc) }}</p><p v-if="m.hist" class="prose">{{ l(m.hist) }}</p>
      <div class="row2"><router-link v-if="items.length" class="btn main" :to="`/museums/${m.id}/tour`"><q-icon name="directions_walk" />{{ t('mus.tour') }}</router-link><a v-if="m.site" class="btn" :href="m.site" target="_blank" rel="noopener">{{ t('mus.site') }}</a><a v-if="m.search" class="btn quiet" :href="m.search" target="_blank" rel="noopener">{{ t('mus.collSearch') }}</a></div></div></div>
    <div class="cols sec"><MiniMap :points="[{ ...m.at, kind: 'museum', label: l(m.city) }]" :center="[m.at.lng, m.at.lat]" :zoom="4" class="mp" /><dl class="facts"><template v-if="m.year"><dt>{{ t('mus.since') }}</dt><dd>{{ m.year }}</dd></template><dt>{{ t('mus.address') }}</dt><dd>{{ l(m.address) || t('common.notRecorded') }}</dd><template v-if="m.coll"><dt>{{ t('mus.coll') }}</dt><dd>{{ l(m.coll) }}</dd></template><dt>{{ t('mus.inCat') }}</dt><dd>{{ items.length }}</dd></dl></div>
    <section class="sec"><h2>{{ t('mus.objects') }}</h2><div v-if="items.length" class="grid"><RecordCard v-for="a in items" :id="a.id" :key="a.id" kind="artefact" :name="a.name" :media="a.id" :line="t(`custody.${a.custody}`)" /></div><p v-else class="muted">{{ t('mus.noObjects') }} <a v-if="m.search || m.site" :href="m.search || m.site" target="_blank" rel="noopener">{{ t('mus.collSearch') }}</a></p></section></q-page>
</template>
<style scoped>.tp { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 380px), 1fr)); gap: clamp(24px, 4vw, 56px); align-items: center; } .tp h1 { margin: 6px 0 18px; } .mp { height: 320px; } .nt { background: color-mix(in srgb, var(--gold) 20%, transparent); padding: 10px 14px; }</style>
