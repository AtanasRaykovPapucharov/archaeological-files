<script setup>
import { computed } from 'vue'
import { mysteries, donaProfile } from 'src/data/mysteries'
import RecordCard from 'src/components/common/RecordCard.vue'
import SourceList from 'src/components/common/SourceList.vue'
import { useL } from 'src/composables/useL'
const { t, l } = useL(), all = mysteries.filter((m) => m.tags.includes('dona'))
const groups = computed(() => [['auth', [...all.filter((m) => m.id === 'dona-planes'), ...mysteries.filter((m) => m.id === 'baghdad')]], ['unv', all.filter((m) => m.cls === 'unverified')]])
</script>
<template>
  <q-page class="wrap page"><header class="head"><h1>{{ t('dona.title') }}</h1></header><div class="cols"><p class="prose">{{ l(donaProfile.text) }}</p><section class="panel"><h2 class="h3">{{ t('dona.ask') }}</h2><ol><li v-for="(q, i) in donaProfile.questions" :key="i">{{ l(q) }}</li></ol></section></div>
    <section v-for="[g, rows] in groups" :key="g" class="sec"><h2>{{ t(`dona.${g}`) }}</h2><p class="ld">{{ t(`dona.${g}d`) }}</p><div class="grid"><RecordCard :level="2" v-for="m in rows" :id="m.id" :key="m.id" kind="mystery" :name="m.name" :media="m.img || 'none'" :line="l(m.consensus)" :status="m.cls" /></div></section>
    <section class="sec"><h2>{{ t('a.sources') }}</h2><SourceList :sources="all[0].sources" /></section></q-page>
</template>
<style scoped>ol { padding-left: 20px; margin: 12px 0 0; } li + li { margin-top: 10px; } .ld { max-width: 64ch; color: var(--ink2); margin-bottom: 20px; }</style>
