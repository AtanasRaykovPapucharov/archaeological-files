<script setup>
import { useAchievementStore } from 'src/stores/achievement'
import { useL } from 'src/composables/useL'
const ach = useAchievementStore(), { t, l } = useL()
</script>
<template>
  <q-page class="wrap page"><header class="head"><h1>{{ t('sec.title') }}</h1><p>{{ t('sec.lead', { n: ach.keys }) }}</p></header>
    <div class="ls"><article v-for="s in ach.secrets" :key="s.id" :class="{ open: s.open }"><template v-if="s.open"><h2>{{ l(s.title) }}</h2><p class="prose">{{ l(s.text) }}</p><a :href="`https://en.wikipedia.org/wiki/${s.wiki}`" target="_blank" rel="noopener">{{ t('sec.source') }}</a></template><template v-else><q-icon name="lock" size="30px" /><p>{{ t('sec.need', { n: s.need - ach.keys }) }}</p></template></article></div>
    <p class="sec"><router-link class="btn" to="/forgery-lab">{{ t('sec.go') }}</router-link></p></q-page>
</template>
<style scoped>.ls { display: grid; gap: 16px; } article { background: #0a1120; color: #a9a696; padding: 26px 28px; display: flex; gap: 18px; align-items: center; } article p { margin: 0; } article.open { background: var(--paper); color: var(--paperink); display: block; } .open h2 { color: var(--paperink); margin-bottom: 12px; } .open a { color: #7d5816; display: inline-block; margin-top: 12px; }</style>
