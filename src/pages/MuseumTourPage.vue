<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useMuseumsStore } from 'src/stores/museums'
import { useUserStore } from 'src/stores/user'
import PhotoPlate from 'src/components/common/PhotoPlate.vue'
import NotFound from 'src/components/common/NotFound.vue'
import { useL } from 'src/composables/useL'
/** Walk through the objects of one museum, oldest first. */
const route = useRoute(), st = useMuseumsStore(), { t, l } = useL()
const m = computed(() => st.get(route.params.id)), items = computed(() => (m.value ? [...st.holdings(m.value.id)].sort((a, b) => a.year - b.year) : [])), i = ref(0)
const a = computed(() => items.value[i.value])
const go = (d) => { i.value = Math.max(0, Math.min(items.value.length - 1, i.value + d)); if (a.value) useUserStore().visit('artefact', a.value.id) }
const key = (e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }
onMounted(() => { addEventListener('keydown', key); go(0) }); onBeforeUnmount(() => removeEventListener('keydown', key))
</script>
<template>
  <NotFound v-if="!a" to="/museums" />
  <q-page v-else class="tour"><div class="wrap g"><div class="pic"><transition name="fade" mode="out-in"><PhotoPlate :key="a.id" :media="a.id" :name="l(a.name)" ratio="1" fit="contain" sizes="(max-width: 900px) 94vw, 700px" credit eager /></transition></div>
    <div class="tx"><p class="small">{{ l(m.name) }}, {{ t('tour.stop', { a: i + 1, b: items.length }) }}</p><h1>{{ l(a.name) }}</h1><p class="muted">{{ l(a.date) }}</p><p class="prose">{{ l(a.desc) }}</p><p class="prose">{{ l(a.sig) }}</p>
      <div class="row2"><button class="btn" :disabled="!i" @click="go(-1)"><q-icon name="chevron_left" />{{ t('tour.prev') }}</button><button v-if="i < items.length - 1" class="btn main" @click="go(1)">{{ t('tour.next') }}<q-icon name="chevron_right" /></button><router-link v-else class="btn main" :to="`/museums/${m.id}`">{{ t('tour.end') }}</router-link></div><p class="sec"><router-link :to="`/artefacts/${a.id}`">{{ t('tour.more') }}</router-link></p></div></div></q-page>
</template>
<style scoped>.tour { background: radial-gradient(ellipse at 30% 30%, #26344d, #0a1120 75%); color: #efe6d2; } .tour h1 { color: #f5ecd6; margin: 6px 0; } .tour .btn:not(.main) { color: #efe6d2; } .tour .muted, .tour .small { color: #b9b3a2; } .tour a:not(.btn) { color: #d0ab62; } .g { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: clamp(24px, 5vw, 70px); align-items: center; min-height: calc(100vh - 66px); padding-block: 30px; } @media (max-width: 800px) { .g { grid-template-columns: minmax(0, 1fr); } } .pic :deep(.frame) { background: none; }</style>
