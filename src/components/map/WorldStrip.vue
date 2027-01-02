<script setup>
import { computed } from 'vue'
import { useQuasar } from 'quasar'
/** The front-page map is a picture with dots in the right places: no map engine until somebody opens the atlas. */
const props = defineProps({ points: Array })
const $q = useQuasar(), W = 2048, TOP = 384, H = 969, r = Math.PI / 180
const dots = computed(() => props.points.map((p) => [(p.lng + 180) / 360 * W, (1 - Math.asinh(Math.tan(p.lat * r)) / Math.PI) / 2 * W - TOP]))
const src = computed(() => `${import.meta.env.BASE_URL || './'}tiles/world-${$q.dark.isActive ? 'dark' : 'light'}.webp`)
</script>
<template>
  <div class="ws"><div class="in"><img :src="src" alt="" loading="lazy" decoding="async" :width="W" :height="H"><svg :viewBox="`0 0 ${W} ${H}`" aria-hidden="true"><circle v-for="(d, i) in dots" :key="i" :cx="d[0]" :cy="d[1]" r="6.5" /></svg></div></div>
</template>
<style scoped>.ws { overflow: hidden; background: #0b1322; display: grid; place-items: center; } .body--light .ws { background: #b9c6c2; } .in { position: relative; aspect-ratio: 2048 / 969; min-width: 100%; min-height: 100%; } .in > * { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } circle { fill: #d0ab62; stroke: #0d1626; stroke-width: 2.5; }</style>
