<script setup>
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from 'src/stores/app'
import { search } from 'src/services/search'
import { useL } from 'src/composables/useL'
const app = useAppStore(), router = useRouter(), { t, l } = useL()
const q = ref(''), cur = ref(0)
const hits = computed(() => search(q.value))
watch(q, () => { cur.value = 0 })
const go = (h) => { if (!h) return; app.searchOpen = false; q.value = ''; router.push(h.to) }
const key = (e) => { if (e.key === 'ArrowDown') { cur.value = Math.min(cur.value + 1, hits.value.length - 1); e.preventDefault() } else if (e.key === 'ArrowUp') { cur.value = Math.max(cur.value - 1, 0); e.preventDefault() } else if (e.key === 'Enter') { e.preventDefault(); go(hits.value[cur.value]) } }
</script>
<template>
  <q-dialog v-model="app.searchOpen" position="top">
    <q-card class="sb">
      <q-input v-model="q" autofocus outlined debounce="80" :label="t('search.label')" @keydown="key"><template #prepend><q-icon name="search" /></template></q-input>
      <div class="res" role="listbox" :aria-label="t('search.results')">
        <button v-for="(h, i) in hits" :key="h.kind + h.id" role="option" :aria-selected="i === cur" :class="{ on: i === cur }" @click="go(h)" @mousemove="cur = i"><span>{{ l(h.name) }}</span><small class="muted">{{ t(`kind.${h.kind}`) }}</small></button>
        <p v-if="q && !hits.length" class="muted">{{ t('search.none', { q }) }}</p><p v-else-if="!q" class="muted">{{ t('search.hint') }}</p>
      </div>
    </q-card>
  </q-dialog>
</template>
<style scoped>.sb { width: 640px; max-width: 94vw; padding: 16px; margin-top: 8vh; } .res { max-height: 56vh; overflow: auto; padding-top: 10px; } .res button { display: flex; justify-content: space-between; gap: 12px; width: 100%; min-height: 44px; align-items: center; padding: 8px 10px; border: 0; background: none; color: var(--ink); text-align: left; cursor: pointer; } .res .on { background: var(--panel2); } p { padding: 10px; margin: 0; }</style>
