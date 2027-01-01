<script setup>
import { computed, ref } from 'vue'
import { useL } from 'src/composables/useL'
/** Slide the beam's ring pattern along the master sequence until they agree. */
const { t } = useL(), master = [5, 8, 3, 9, 6, 2, 7, 10, 4, 6, 9, 3, 3, 8, 5, 10, 2, 6, 7, 4, 9, 8, 3, 5, 10, 6, 2, 8, 4, 7], START = 990, TRUE = 11
const beam = master.slice(TRUE, TRUE + 11), pos = ref(2), ok = computed(() => pos.value === TRUE)
const match = computed(() => Math.round(100 * beam.filter((v, i) => Math.abs(v - master[pos.value + i]) < 1).length / beam.length))
const x = (arr, i) => arr.slice(0, i).reduce((s, v) => s + v, 0)
</script>
<template><div class="w"><h3>{{ t('w.dendro') }}</h3><p>{{ t('w.dendroAsk') }}</p><svg viewBox="0 0 600 150" role="img" :aria-label="t('w.dendro')"><g v-for="(v, i) in master" :key="i"><rect :x="i * 20" :y="62 - v * 5" width="18" :height="v * 5" :fill="i >= pos && i < pos + 11 ? 'var(--gold)' : 'var(--bronze)'" :opacity="i >= pos && i < pos + 11 ? 1 : .45" /></g><path d="M0 64H600" stroke="currentColor" opacity=".5" /><g v-for="(v, i) in beam" :key="'b' + i"><rect :x="(pos + i) * 20" y="68" width="18" :height="v * 5" :fill="ok ? '#6fa37c' : 'var(--winetext)'" /></g><text x="0" y="144" font-size="13" fill="currentColor">{{ START }}</text><text x="600" y="144" text-anchor="end" font-size="13" fill="currentColor">{{ START + 29 }}</text></svg><q-slider v-model="pos" :min="0" :max="19" :step="1" color="primary" :aria-label="t('w.dendro')" /><p role="status"><strong>{{ t('w.match', { n: match }) }}</strong> {{ ok ? t('w.felled', { y: START + TRUE + 10 }) : '' }}</p></div></template>
<style scoped>.w { border: 1px solid var(--rule); padding: 20px; display: grid; gap: 10px; } svg { width: 100%; } p { margin: 0; }</style>
