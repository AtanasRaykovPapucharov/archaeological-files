<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { people } from 'src/data/people'
import { pickOfDay } from 'src/composables/useToday'
import PhotoPlate from 'src/components/common/PhotoPlate.vue'
import RefLink from 'src/components/common/RefLink.vue'
import SourceList from 'src/components/common/SourceList.vue'
import { useL } from 'src/composables/useL'
const route = useRoute(), { t, l } = useL(), today = pickOfDay(people, 5), cur = computed(() => people.find((p) => p.id === route.params.id) || today)
</script>
<template>
  <q-page class="wrap page"><header class="head"><h1>{{ t('ppl.title') }}</h1><p>{{ t('ppl.lead') }}</p></header>
    <article class="ft"><PhotoPlate :key="cur.id" :media="cur.img || 'p-none'" :name="l(cur.name)" ratio="3/4" sizes="(max-width: 560px) 92vw, 420px" credit eager /><div><p v-if="cur.id === today.id" class="gd">{{ t('ppl.today') }}</p><h2>{{ l(cur.name) }}</h2><p class="muted">{{ cur.years }}. {{ l(cur.field) }}</p><p class="prose">{{ l(cur.bio) }}</p><p class="prose">{{ l(cur.legacy) }}</p><p><span class="muted">{{ t('ppl.place') }}</span> <RefLink kind="site" :id="cur.rel" /></p><SourceList :sources="cur.sources" /></div></article>
    <nav class="gr sec"><router-link v-for="p in people" :key="p.id" :to="`/people/${p.id}`" :class="{ on: p.id === cur.id }"><PhotoPlate :media="p.img || 'p-none'" :name="l(p.name)" ratio="3/4" sizes="160px" decor /><strong>{{ l(p.name) }}</strong><span class="small muted">{{ l(p.field) }}</span></router-link></nav></q-page>
</template>
<style scoped>.ft { display: grid; grid-template-columns: minmax(0, 300px) minmax(0, 1fr); gap: clamp(24px, 4vw, 56px); align-items: center; } @media (max-width: 640px) { .ft { grid-template-columns: 1fr; } } .gd { color: var(--gold); margin: 0 0 6px; } .prose { margin-top: 12px; } .gr { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 20px; } .gr a { color: var(--ink); text-decoration: none; line-height: 1.25; } .gr strong { display: block; padding-top: 8px; font-weight: 500; } .gr a:hover strong, .on strong { color: var(--gold); }</style>
