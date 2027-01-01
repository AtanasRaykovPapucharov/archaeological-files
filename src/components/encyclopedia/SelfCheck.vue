<script setup>
import { ref } from 'vue'
import { useEncyclopediaStore } from 'src/stores/encyclopedia'
import { useL } from 'src/composables/useL'
const props = defineProps({ article: Object }), st = useEncyclopediaStore(), { t, l } = useL(), pick = ref(null), gained = ref(false)
const go = (i) => { if (pick.value !== null) return; pick.value = i; gained.value = st.answer(props.article.id, i === props.article.q[2]) }
</script>
<template><section class="panel"><h3>{{ l(article.q[0]) }}</h3><div class="op"><button v-for="(o, i) in article.q[1]" :key="i" :disabled="pick !== null" :class="{ ok: pick !== null && i === article.q[2], no: pick === i && i !== article.q[2] }" @click="go(i)">{{ l(o) }}</button></div><p role="status">{{ pick === null ? '' : pick === article.q[2] ? t('enc.right') + (gained ? ` +8 ${t('xp')}` : '') : t('enc.wrong') }} <button v-if="pick !== null && pick !== article.q[2]" class="chip" @click="pick = null">{{ t('enc.retry') }}</button></p></section></template>
<style scoped>.op { display: grid; gap: 8px; margin: 14px 0; } .op button { text-align: left; min-height: 46px; padding: 10px 14px; border: 1px solid var(--rule); background: none; color: var(--ink); cursor: pointer; } .op button:not(:disabled):hover { border-color: var(--gold); } .op .ok { background: #2f6440; color: #fff; } .op .no { background: var(--wine); color: #fff; } p { margin: 0; min-height: 1.5em; }</style>
