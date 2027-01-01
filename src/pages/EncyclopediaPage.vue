<script setup>
import { computed, ref } from 'vue'
import { useEncyclopediaStore } from 'src/stores/encyclopedia'
import { fold } from 'src/services/search'
import { useL } from 'src/composables/useL'
const st = useEncyclopediaStore(), { t, l } = useL(), q = ref('')
const groups = computed(() => st.sections.map((s) => [s, st.bySection(s).filter((a) => !q.value || fold(`${a.name.bg} ${a.name.en} ${l(a.intro)}`).includes(fold(q.value)))]).filter((g) => g[1].length))
</script>
<template>
  <q-page class="wrap page"><header class="head"><h1>{{ t('enc.title') }}</h1><p>{{ t('enc.lead') }}</p></header><q-input v-model="q" outlined dense debounce="120" clearable class="sr" :label="t('enc.search')" @clear="q = ''" />
    <section v-for="[s, rows] in groups" :key="s" class="sec g"><h2>{{ t(`enc.s.${s}`) }}</h2><div class="ls"><router-link v-for="a in rows" :key="a.id" :to="a.civ ? `/civilizations/${a.civ}` : `/encyclopedia/${a.id}`"><strong>{{ l(a.name) }} <q-icon v-if="st.passed.includes(a.id)" name="done" :title="t('common.read')" /><q-icon v-if="a.widget" name="touch_app" :title="t('enc.interactive')" /></strong><span>{{ l(a.intro) }}</span></router-link></div></section><p v-if="!groups.length" class="muted sec">{{ t('f.none') }}</p></q-page>
</template>
<style scoped>.sr { max-width: 420px; } .g { display: grid; grid-template-columns: 240px minmax(0, 1fr); gap: 30px; } @media (max-width: 800px) { .g { grid-template-columns: 1fr; gap: 8px; } } .ls { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 0 36px; } .ls a { border-top: 1px solid var(--rule); padding: 14px 0; text-decoration: none; color: var(--ink); } .ls strong { font: 400 1.25rem var(--display); display: block; } .ls a:hover strong { color: var(--gold); } .ls span { color: var(--ink2); font-size: .94rem; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; } .ls .q-icon { color: var(--gold); font-size: 17px; }</style>
