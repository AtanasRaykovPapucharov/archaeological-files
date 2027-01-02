<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { crimes } from 'src/data/crimes'
import PhotoPlate from 'src/components/common/PhotoPlate.vue'
import { useL } from 'src/composables/useL'
const route = useRoute(), { t, l } = useL(), kind = ref(null), status = ref(null)
watch(() => route.query.status, (s) => { status.value = s || null }, { immediate: true })
const rows = computed(() => crimes.filter((c) => (!kind.value || c.kind === kind.value) && (!status.value || c.status === status.value || (status.value === 'missing' && c.status === 'partial'))).sort((a, b) => b.year - a.year))
</script>
<template>
  <q-page class="wrap page"><header class="head"><h1>{{ t(status === 'missing' ? 'cr.lostT' : 'cr.title') }}</h1><p>{{ t(status === 'missing' ? 'cr.lostL' : 'cr.lead') }}</p></header>
    <div class="chipbar"><button class="chip" :aria-pressed="!kind" @click="kind = null">{{ t('common.all') }}</button><button v-for="k in ['theft', 'looting', 'trafficking', 'forgery']" :key="k" class="chip" :aria-pressed="kind === k" @click="kind = k">{{ t(`type.${k}`) }}</button><button class="chip" :aria-pressed="status === 'missing'" @click="status = status === 'missing' ? null : 'missing'"><q-icon name="search_off" />{{ t('cr.still') }}</button></div>
    <div class="sec ls"><router-link v-for="c in rows" :key="c.id" :to="`/art-crime/${c.id}`"><span class="yr">{{ c.year }}</span><PhotoPlate :media="c.img || 'none'" :name="l(c.name)" ratio="4/3" decor /><div><h2 class="h3">{{ l(c.name) }}</h2><p>{{ l(c.object) }}</p><p class="small"><strong :class="c.status">{{ t(`cstatus.${c.status}`) }}</strong> {{ l(c.outcome) }}</p></div></router-link></div><p v-if="!rows.length" class="muted">{{ t('f.none') }}</p></q-page>
</template>
<style scoped>.ls a { display: grid; grid-template-columns: 110px 200px minmax(0, 1fr); gap: 28px; border-top: 1px solid var(--rule); padding: 22px 0; color: var(--ink); text-decoration: none; align-items: start; } .ls a:hover .h3 { color: var(--gold); } .yr { font: 400 2.3rem/1 var(--display); color: var(--gold); } p { margin: 6px 0 0; color: var(--ink2); } .missing, .partial { color: var(--winetext); } .recovered, .returned { color: #6fa37c; } .body--light .recovered, .body--light .returned { color: #2f6440; } @media (max-width: 700px) { .ls a { grid-template-columns: 110px minmax(0, 1fr); gap: 14px; } .yr { grid-column: 1 / -1; } }</style>
