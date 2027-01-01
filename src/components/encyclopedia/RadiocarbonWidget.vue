<script setup>
import { computed, ref } from 'vue'
import { useL } from 'src/composables/useL'
const { t, locale } = useL(), age = ref(5730), HALF = 5730
const left = computed(() => Math.pow(0.5, age.value / HALF) * 100)
const curve = Array.from({ length: 61 }, (_, i) => `${i ? 'L' : 'M'}${40 + i * 9} ${190 - Math.pow(0.5, (i * 1000) / HALF) * 165}`).join(' ')
const samples = [['voynich', 607], ['isaiah', 2150], ['gobekli', 11500], ['chauvet', 36500]]
const n = (x) => new Intl.NumberFormat(locale.value).format(Math.round(x))
</script>
<template><div class="w"><h3>{{ t('w.c14') }}</h3><svg viewBox="0 0 600 220" role="img" :aria-label="t('w.c14')"><path d="M40 20V190H585" fill="none" stroke="currentColor" opacity=".4" /><g v-for="k in 9" :key="k"><path :d="`M${40 + k * HALF / 1000 * 9} 190v5`" stroke="currentColor" opacity=".5" /></g><path :d="curve" fill="none" stroke="var(--gold)" stroke-width="3" /><path :d="`M${40 + age / 1000 * 9} 190V${190 - left * 1.65}`" stroke="var(--winetext)" stroke-dasharray="4 3" /><circle :cx="40 + age / 1000 * 9" :cy="190 - left * 1.65" r="7" fill="var(--winetext)" /><text x="46" y="18" fill="currentColor" font-size="13">C-14, %</text><text x="585" y="212" fill="currentColor" font-size="13" text-anchor="end">{{ t('w.years') }}</text></svg>
  <p class="out"><strong>{{ n(age) }}</strong> {{ t('w.yearsOld') }}: <strong>{{ left < 1 ? left.toFixed(2) : left.toFixed(1) }}%</strong> {{ t('w.left') }}</p><q-slider v-model="age" :min="0" :max="60000" :step="50" color="primary" :aria-label="t('w.years')" />
  <div class="chipbar"><button v-for="[k, a] in samples" :key="k" class="chip" @click="age = a">{{ t(`w.s.${k}`) }}</button></div><p class="small muted">{{ age > 50000 ? t('w.limit') : t('w.calib') }}</p></div></template>
<style scoped>.w { border: 1px solid var(--rule); padding: 20px; display: grid; gap: 10px; } svg { width: 100%; } p { margin: 0; } .out { font-size: 1.1rem; }</style>
