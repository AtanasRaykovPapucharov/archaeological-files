<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { crimeMap } from 'src/data/crimes'
import { useUserStore } from 'src/stores/user'
import PhotoGallery from 'src/components/common/PhotoGallery.vue'
import SourceList from 'src/components/common/SourceList.vue'
import RefLink from 'src/components/common/RefLink.vue'
import MiniMap from 'src/components/map/MiniMap.vue'
import NotFound from 'src/components/common/NotFound.vue'
import { useL } from 'src/composables/useL'
const route = useRoute(), { t, l } = useL(), c = computed(() => crimeMap[route.params.id])
if (c.value) useUserStore().visit('crime', c.value.id)
</script>
<template>
  <NotFound v-if="!c" to="/art-crime" />
  <q-page v-else class="wrap page"><div class="tp"><div><p class="yr">{{ c.year }}</p><h1>{{ l(c.name) }}</h1><p class="st"><q-icon name="gavel" /> {{ t(`type.${c.kind}`) }}. {{ t(`cstatus.${c.status}`) }}</p><p class="prose">{{ l(c.event) }}</p></div><PhotoGallery v-if="c.img" :media="c.img" :name="l(c.name)" ratio="4/3" /></div>
    <div class="cols sec"><div><section v-for="k in ['back', 'invest', 'outcome']" :key="k" class="bl"><h2>{{ t(`cr.${k}`) }}</h2><p class="prose">{{ l(c[k]) }}</p></section></div><aside><dl class="facts"><dt>{{ t('cr.object') }}</dt><dd>{{ l(c.object) }}</dd><dt>{{ t('cr.owner') }}</dt><dd>{{ l(c.owner) }}</dd><dt>{{ t('cr.suspects') }}</dt><dd>{{ l(c.suspects) }}</dd></dl><MiniMap :points="[{ ...c.at, kind: 'lost' }]" :center="[c.at.lng, c.at.lat]" :zoom="3.4" class="mp" /></aside></div>
    <div v-if="c.rel.length" class="chipbar sec"><RefLink v-for="r in c.rel" :key="r" kind="artefact" :id="r" /></div><section class="sec"><h2>{{ t('a.sources') }}</h2><SourceList :sources="c.sources" /></section></q-page>
</template>
<style scoped>.tp { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr)); gap: clamp(24px, 4vw, 56px); align-items: center; } .yr { font: 400 2.6rem/1 var(--display); color: var(--gold); margin: 0 0 8px; } .st { margin: 14px 0; color: var(--winetext); } .bl { margin-bottom: 26px; } .bl h2 { margin-bottom: 10px; } .mp { height: 260px; margin-top: 20px; }</style>
