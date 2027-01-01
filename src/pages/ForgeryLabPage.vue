<script setup>
import { ref } from 'vue'
import { useQuasar } from 'quasar'
import { useMysteryStore } from 'src/stores/mystery'
import { forgeryLab } from 'src/data/challenges'
import PuzzleCard from 'src/components/detective/PuzzleCard.vue'
import RefLink from 'src/components/common/RefLink.vue'
import { useL } from 'src/composables/useL'
const $q = useQuasar(), st = useMysteryStore(), { t, l } = useL(), i = ref(Math.max(0, forgeryLab.findIndex((f) => !st.lab[f.id])))
const done = (m) => { const xp = st.solveLab(forgeryLab[i.value].id, m); if (xp) $q.notify({ message: `${t('puzzle.solved')} +${xp} ${t('xp')}`, icon: 'verified' }) }
</script>
<template>
  <q-page class="wrap page"><header class="head"><h1>{{ t('lab.title') }}</h1><p>{{ t('lab.lead') }}</p></header>
    <div class="lay"><nav><button v-for="(f, k) in forgeryLab" :key="f.id" :class="{ on: k === i }" @click="i = k"><q-icon :name="st.lab[f.id] ? 'verified' : 'biotech'" />{{ l(f.title) }}</button></nav><div><PuzzleCard :key="forgeryLab[i].id" :puzzle="forgeryLab[i]" lab :done="!!st.lab[forgeryLab[i].id]" @solved="done" /><p class="small muted nt">{{ t('lab.training') }}</p><div class="chipbar"><RefLink v-for="x in ['provenance-research', 'materials', 'art-analysis', 'radiocarbon']" :key="x" kind="article" :id="x" /></div></div></div></q-page>
</template>
<style scoped>.lay { display: grid; grid-template-columns: 250px minmax(0, 1fr); gap: 32px; } @media (max-width: 760px) { .lay { grid-template-columns: minmax(0, 1fr); } } nav button { display: flex; align-items: center; gap: 10px; width: 100%; min-height: 48px; border: 0; border-top: 1px solid var(--rule2); background: none; color: var(--ink); cursor: pointer; text-align: left; } nav .on { color: var(--gold); } nav .q-icon { color: var(--gold); } .nt { margin: 14px 0; }</style>
