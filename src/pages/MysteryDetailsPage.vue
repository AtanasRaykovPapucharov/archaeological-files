<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useQuasar } from 'quasar'
import { useMysteryStore } from 'src/stores/mystery'
import { useUserStore } from 'src/stores/user'
import { useJournalStore } from 'src/stores/journal'
import { artefactMap } from 'src/data/artefacts'
import PhotoGallery from 'src/components/common/PhotoGallery.vue'
import StatusStamp from 'src/components/common/StatusStamp.vue'
import SourceList from 'src/components/common/SourceList.vue'
import RefLink from 'src/components/common/RefLink.vue'
import MiniMap from 'src/components/map/MiniMap.vue'
import NotFound from 'src/components/common/NotFound.vue'
import { useL } from 'src/composables/useL'
const route = useRoute(), $q = useQuasar(), st = useMysteryStore(), journal = useJournalStore(), { t, l } = useL()
const m = computed(() => st.get(route.params.id)); if (m.value) useUserStore().visit('mystery', m.value.id)
const mine = ref('')
const save = () => { if (mine.value.trim().length < 5) return $q.notify({ message: t('jr.short'), icon: 'error_outline' }); journal.save({ kind: 'hypothesis', title: l(m.value.name), text: mine.value.trim(), tags: [], refs: [{ kind: 'mystery', id: m.value.id }] }); mine.value = ''; $q.notify({ message: t('jr.saved'), icon: 'edit_note' }) }
</script>
<template>
  <NotFound v-if="!m" to="/mysteries" />
  <q-page v-else class="wrap page"><div class="tp" :class="{ solo: !m.img }"><div><StatusStamp :status="m.cls" big /><h1>{{ l(m.name) }}</h1><p class="prose">{{ l(m.desc) }}</p></div><PhotoGallery v-if="m.img" :media="m.img" :name="l(m.name)" ratio="4/3" fit="cover" /></div>
    <div class="cols sec"><div><section><h2>{{ t('mys.hist') }}</h2><p class="prose">{{ l(m.hist) }}</p></section>
      <section class="sec"><h2>{{ t('mys.theories') }}</h2><ul class="plain th"><li v-for="(x, i) in m.theories" :key="i">{{ l(x) }}</li></ul></section>
      <div class="vs sec"><section class="sci"><h3>{{ t('mys.consensus') }}</h3><p>{{ l(m.consensus) }}</p></section><section><h3>{{ t('mys.alt') }}</h3><p>{{ l(m.alt) }}</p></section></div></div>
      <aside><section class="panel"><h3>{{ t('mys.open') }}</h3><ul class="plain"><li v-for="(x, i) in m.open" :key="i">{{ l(x) }}</li></ul></section><MiniMap v-if="m.at" :points="[{ ...m.at, kind: 'disputed' }]" :center="[m.at.lng, m.at.lat]" :zoom="2.6" class="mp" /><p v-if="m.at && m.at.precision !== 'exact'" class="small muted">{{ t(`prec.${m.at.precision}`) }}</p></aside></div>
    <form class="panel sec" @submit.prevent="save"><h3>{{ t('mys.mine') }}</h3><q-input v-model="mine" outlined autogrow type="textarea" maxlength="1200" :label="t('mys.mineL')" /><button type="button" class="btn" @click="save">{{ t('mys.toJournal') }}</button></form>
    <section class="sec"><h3>{{ t('mys.rel') }}</h3><div class="chipbar"><RefLink v-if="artefactMap[m.img]" kind="artefact" :id="m.img" /><RefLink v-if="m.img?.startsWith('s-')" kind="site" :id="m.img.slice(2)" /><RefLink v-for="r in m.rel" :key="r" kind="mystery" :id="r" /></div></section>
    <section class="sec"><h2>{{ t('a.sources') }}</h2><SourceList :sources="m.sources" /></section></q-page>
</template>
<style scoped>.tp { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: clamp(24px, 4vw, 56px); align-items: center; } .solo { grid-template-columns: minmax(0, 760px); } @media (max-width: 800px) { .tp { grid-template-columns: minmax(0, 1fr); } } .tp h1 { margin: 16px 0 18px; } .th li { border-top: 1px solid var(--rule); padding: 12px 0; font: 1.1rem/1.5 var(--prose); margin: 0 !important; } .vs { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); gap: 28px; } .vs h3 { margin-bottom: 8px; } .sci { background: var(--panel); padding: 20px; margin: -20px 0 0 -20px; } .mp { height: 240px; margin: 20px 0 8px; } form { display: grid; gap: 14px; justify-items: start; } form .q-input { width: 100%; } aside h3 { margin-bottom: 12px; }</style>
