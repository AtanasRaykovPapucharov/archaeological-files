<script setup>
import { computed } from 'vue'
import RabishaDisc from 'src/components/story/RabishaDisc.vue'
import { useL } from 'src/composables/useL'
/** Draws a piece of story evidence as the kind of paper it is. */
const props = defineProps({ ev: Object, mini: Boolean })
const { l, locale } = useL()
const greek = ['ΤΟΝ ΔΕ ΔΙΣΚΟΝ ΟΥΔΕΙΣ', 'ΕΙΔΕΝ ΠΩΠΟΤΕ ΕΙ ΜΗ', 'Ο ΓΡΑΨΑΣ ΑΥΤΟΝ ΕΝ ΤΩ', 'ΒΙΒΛΙΩ ΤΩΝ ΚΤΗΜΑΤΩΝ']
const lines = computed(() => [86, 72, 90, 64, 80, 40])
</script>
<template>
  <div class="ea" :class="[ev.style, { mini }]">
    <template v-if="ev.id === 'photo-disc'"><div class="ph"><RabishaDisc /></div><span class="cap mono">1938 (?)</span></template>
    <template v-else-if="ev.id === 'ink-number'"><div class="ph silver"><b>ИР 213</b></div></template>
    <template v-else-if="ev.id === 'gala-photo'"><div class="ph"><svg viewBox="0 0 100 62"><rect width="100" height="62" fill="#6b5b48" /><rect x="35" y="6" width="27" height="26" fill="#cfe2ea" /><path d="M48.5 6v26M35 19h27" stroke="#8b7355" stroke-width="1.5" /><rect x="71" y="8" width="19" height="24" fill="#7b2036" /><circle cx="21" cy="15" r="7" fill="#efe6d2" /><path d="M21 10v5l3 2" stroke="#222" fill="none" /><path d="M44 62c0-14 3-18 8-18s8 4 8 18z" fill="#2b1016" /><circle cx="52" cy="39" r="5" fill="#eccbb0" /></svg></div></template>
    <template v-else-if="ev.id === 'auction-video'"><div class="ph"><svg viewBox="0 0 100 62"><rect width="100" height="62" fill="#1b2a26" /><path d="M30 62V40h40v22z" fill="#6a4a25" /><circle cx="50" cy="24" r="6" fill="#ecc9a8" /><path d="M40 40c0-8 4-10 10-10s10 2 10 10z" fill="#111" /><text x="6" y="12" font-size="6" fill="#d4707f" font-family="monospace">REC 14.03 21:38</text></svg></div></template>
    <template v-else-if="ev.style === 'tag'"><i class="hole" /><b class="mono">{{ ev.id === 'tag' ? 'РБ 39/28/7' : 'SOF → NAP' }}</b><span class="mono">{{ ev.id === 'tag' ? '№ ________' : '12 III, RADEVA A.' }}</span></template>
    <template v-else-if="ev.style === 'stamp'"><svg viewBox="0 0 120 80"><g fill="none" stroke="#33507a" stroke-width="2.2" transform="rotate(-9 60 40)"><circle cx="46" cy="40" r="27" /><circle cx="46" cy="40" r="19" /><path d="M72 28h40M74 36h40M74 44h40M72 52h40" /></g><text x="46" y="38" text-anchor="middle" font-size="9" fill="#33507a" transform="rotate(-9 60 40)" font-family="monospace">16 III</text><text x="46" y="49" text-anchor="middle" font-size="7.5" fill="#33507a" transform="rotate(-9 60 40)" font-family="monospace">NAPOLI</text></svg></template>
    <template v-else-if="ev.style === 'parchment'"><p v-for="g in greek" :key="g" lang="grc">{{ g }}</p></template>
    <template v-else-if="ev.style === 'note'"><p class="hand">{{ l(ev.desc) }}</p></template>
    <template v-else><strong>{{ l(ev.title) }}</strong><i v-for="(w, i) in lines" :key="i" class="ln" :style="{ width: w + '%' }" /><span class="seal" /></template>
  </div>
</template>
<style scoped>
.ea { text-align: left; background: #e9ddc0; color: #2a2013; position: relative; aspect-ratio: 4/3; padding: 9%; overflow: hidden; display: flex; flex-direction: column; justify-content: center; gap: 6px; font-size: .95rem; container-type: inline-size; }
.photo { background: #f4efe2; padding: 5% 5% 12%; } .ph { flex: 1; min-height: 0; display: grid; place-items: center; background: #2b2b2b; overflow: hidden; } .ph svg { width: 100%; height: 100%; } .ph :deep(svg) { width: 88%; height: auto; padding: 0; } .ph > svg { padding: 0 !important; max-width: none !important; } .cap { position: absolute; bottom: 3%; left: 6%; font-size: 5cqi; }
.silver { background: radial-gradient(circle at 40% 35%, #e6e6e2, #8d8f92 60%, #55585d); } .silver b { font-family: var(--prose); font-size: 13cqi; font-weight: 500; color: #1d2430; transform: rotate(-4deg); }
.tag { background: #d9bd8a; align-items: center; text-align: center; clip-path: polygon(12% 0, 88% 0, 100% 22%, 100% 100%, 0 100%, 0 22%); } .tag b { font-size: 11cqi; } .tag span { font-size: 5cqi; opacity: .75; } .hole { width: 9cqi; height: 9cqi; border-radius: 50%; background: #3a2a17; position: absolute; top: 9%; }
.stamp { background: #cdb68d; padding: 4%; } .stamp svg { width: 100%; }
.parchment { background: linear-gradient(120deg, #dcc596, #c9ab74); clip-path: polygon(0 3%, 97% 0, 92% 14%, 98% 30%, 90% 47%, 96% 63%, 89% 80%, 94% 100%, 3% 97%); } .parchment p { margin: 0; font-family: var(--prose); font-size: 6.6cqi; letter-spacing: .08em; color: #4a2a12; white-space: nowrap; }
.note { background: #f0e4c6; } .hand { margin: 0; font-family: var(--prose); font-style: italic; font-size: clamp(.72rem, 6.2cqi, 1.25rem); line-height: 1.35; color: #4b2f17; transform: rotate(-1.5deg); display: -webkit-box; -webkit-line-clamp: 6; -webkit-box-orient: vertical; overflow: hidden; }
.report { background: #eee6d3; justify-content: flex-start; } .report strong { font-family: var(--display); font-weight: 700; font-size: clamp(.78rem, 7cqi, 1.3rem); line-height: 1.1; margin-bottom: 4%; } .ln { height: 2.4cqi; max-height: 7px; background: #2a201333; flex: none; } .seal { position: absolute; right: 8%; bottom: 8%; width: 17cqi; height: 17cqi; border-radius: 50%; border: 1.2cqi solid #7b2036aa; }
</style>
