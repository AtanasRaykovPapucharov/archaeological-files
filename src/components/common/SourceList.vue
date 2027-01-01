<script setup>
import { useL } from 'src/composables/useL'
defineProps({ sources: Array })
const { t } = useL()
</script>
<template>
  <ul class="plain src"><li v-for="s in sources" :key="s.title"><q-icon :name="s.kind === 'print' ? 'menu_book' : s.kind === 'overview' ? 'explore' : 'verified'" />
    <span><a v-if="s.url" :href="s.url" target="_blank" rel="noopener">{{ s.title }}</a><template v-else>{{ s.title }}</template> <small class="muted">{{ t(`source.${s.kind}`) }}</small></span></li></ul>
</template>
<style scoped>.src li { display: flex; gap: 10px; overflow-wrap: anywhere; } .src .q-icon { color: var(--gold); margin-top: 4px; } small { display: block; font-size: .84rem; }</style>
