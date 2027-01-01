<script setup>
import { ref } from 'vue'
import RabishaDisc from './RabishaDisc.vue'
import EvidenceArt from 'src/components/detective/EvidenceArt.vue'
import { evidenceMap } from 'src/data/investigations'
import { useL } from 'src/composables/useL'
/** The anonymous package laid out under a lamp. Every object can be picked up. */
const { t, l } = useL()
const open = ref(null)
const items = ['photo-disc', 'parchment', 'tag', 'note']
</script>
<template>
  <div class="desk">
    <button v-for="id in items" :key="id" :class="['it', `d-${id}`]" :aria-label="`${t('desk.pick')}: ${l(evidenceMap[id].title)}`" @click="open = evidenceMap[id]"><EvidenceArt :ev="evidenceMap[id]" /></button>
    <q-dialog :model-value="!!open" @update:model-value="open = null">
      <q-card v-if="open" class="dc"><div class="art"><RabishaDisc v-if="open.id === 'photo-disc'" /><EvidenceArt v-else :ev="open" /></div><div class="tx"><h3>{{ l(open.title) }}</h3><p>{{ l(open.desc) }}</p><p class="muted">{{ l(open.detail) }}</p><button class="btn" @click="open = null">{{ t('desk.back') }}</button></div></q-card>
    </q-dialog>
  </div>
</template>
<style scoped>
.desk { position: relative; width: 100%; aspect-ratio: 1.08; max-width: 620px; margin-inline: auto; }
.it { position: absolute; border: 0; padding: 0; background: none; cursor: pointer; filter: drop-shadow(0 12px 14px rgba(0, 0, 0, .55)); transition: transform .25s; } .it:hover, .it:focus-visible { z-index: 5; }
.d-photo-disc { width: 56%; left: 3%; top: 2%; transform: rotate(-6deg); } .d-photo-disc :deep(.ea) { aspect-ratio: .88; } .d-photo-disc:hover { transform: rotate(-4deg) translateY(-8px); }
.d-parchment { width: 47%; right: 1%; top: 7%; transform: rotate(7deg); } .d-parchment:hover { transform: rotate(5deg) translateY(-8px); }
.d-tag { width: 29%; left: 8%; bottom: 4%; transform: rotate(9deg); } .d-tag:hover { transform: rotate(6deg) translateY(-8px); } .d-tag :deep(.ea) { aspect-ratio: 1.35; }
.d-note { width: 52%; right: 4%; bottom: 3%; transform: rotate(-3deg); } .d-note:hover { transform: rotate(-1deg) translateY(-8px); }
.dc { max-width: 720px; width: 94vw; display: grid; grid-template-columns: 1fr 1fr; gap: 24px; padding: 24px; } @media (max-width: 620px) { .dc { grid-template-columns: 1fr; } } .tx h3 { margin-bottom: 10px; }
</style>
