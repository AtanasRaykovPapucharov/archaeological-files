<script setup>
import { computed, ref } from 'vue'
import { useL } from 'src/composables/useL'
/** Click the layers from oldest to youngest. The pit is the trap. */
const { t } = useL(), order = ['bedrock', 'hearth', 'floor', 'pit', 'topsoil'], picked = ref([]), wrong = ref(null), done = computed(() => picked.value.length === order.length)
const go = (k) => { if (done.value || picked.value.includes(k)) return; if (order[picked.value.length] === k) { picked.value.push(k); wrong.value = null } else wrong.value = k }
const shapes = [['bedrock', 'M0 190H600V240H0z', '#5b5a57'], ['hearth', 'M0 130H600V190H0z', '#4a3527'], ['floor', 'M0 78H600V130H0z', '#a58553'], ['topsoil', 'M0 20H600V78H0z', '#6b5a33'], ['pit', 'M330 78H440L424 206H346z', '#8a3b2c']]
const num = { bedrock: [60, 222], hearth: [60, 166], floor: [60, 110], topsoil: [60, 55], pit: [385, 150] }
</script>
<template><div class="w"><h3>{{ t('w.strata') }}</h3><p>{{ t('w.strataAsk') }}</p><svg viewBox="0 0 600 240"><g v-for="[k, d, c] in shapes" :key="k" role="button" tabindex="0" :aria-label="t(`w.l.${k}`)" @click="go(k)" @keydown.enter="go(k)"><path :d="d" :fill="c" :stroke="picked.includes(k) ? '#f4d68f' : wrong === k ? '#ff5f7c' : '#0003'" stroke-width="3" /><text :x="num[k][0]" :y="num[k][1]" fill="#fff" font-size="15" text-anchor="middle">{{ picked.includes(k) ? picked.indexOf(k) + 1 : '?' }}</text><text v-if="k !== 'pit'" x="588" :y="num[k][1]" fill="#fff" font-size="14" text-anchor="end">{{ t(`w.l.${k}`) }}</text><text v-else x="385" y="104" fill="#fff" font-size="14" text-anchor="middle">{{ t('w.l.pit') }}</text></g></svg><p role="status">{{ done ? t('w.strataDone') : wrong ? t('w.strataNo') : '' }}</p><button v-if="done" class="btn quiet" @click="picked = []">{{ t('w.again') }}</button></div></template>
<style scoped>.w { border: 1px solid var(--rule); padding: 20px; display: grid; gap: 10px; justify-items: start; } svg { width: 100%; } svg g { cursor: pointer; } p { margin: 0; }</style>
