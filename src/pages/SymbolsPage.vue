<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { symbols, symbolMap } from 'src/data/symbols'
import PhotoGallery from 'src/components/common/PhotoGallery.vue'
import SourceList from 'src/components/common/SourceList.vue'
import { useL } from 'src/composables/useL'
const route = useRoute(), { t, l, join } = useL(), s = computed(() => symbolMap[route.params.id] || symbols[2])
</script>
<template>
  <q-page class="wrap page"><header class="head"><h1>{{ t('sym.title') }}</h1><p>{{ t('sym.lead') }}</p></header>
    <div class="lay"><nav><section v-for="st in ['unread', 'read']" :key="st"><h2 class="h3">{{ t(`sym.${st}`) }}</h2><router-link v-for="x in symbols.filter((k) => k.state === st)" :key="x.id" :to="`/symbols/${x.id}`" :class="{ on: x.id === s.id }">{{ l(x.name) }}</router-link></section></nav>
      <article><p v-if="s.glyphs" class="gl" aria-hidden="true">{{ s.glyphs }}</p><h2>{{ l(s.name) }}</h2><p class="muted">{{ join(l(s.when), l(s.where)) }}</p><p class="prose">{{ l(s.text) }}</p><div class="two"><PhotoGallery v-if="s.img" :media="s.img" :name="l(s.name)" ratio="4/3" /><section><h2 class="h3">{{ t(s.state === 'read' ? 'sym.how' : 'sym.why') }}</h2><p>{{ l(s.how) }}</p><SourceList :sources="s.sources" /></section></div></article></div></q-page>
</template>
<style scoped>.lay { display: grid; grid-template-columns: 240px minmax(0, 1fr); gap: clamp(24px, 5vw, 64px); } @media (max-width: 800px) { .lay { grid-template-columns: 1fr; } } nav .h3 { margin: 0 0 6px; } nav section + section { margin-top: 24px; } nav a { display: flex; align-items: center; min-height: 40px; color: var(--ink2); text-decoration: none; border-top: 1px solid var(--rule2); } nav a:hover, nav .on { color: var(--gold); } .gl { font-size: clamp(2.4rem, 8vw, 5rem); line-height: 1.2; color: var(--gold); margin: 0 0 12px; font-family: 'Noto Sans Cuneiform', 'Noto Sans Egyptian Hieroglyphs', 'Noto Sans Linear A', 'Noto Sans Linear B', 'Noto Sans Glagolitic', 'Noto Sans Runic', 'Noto Sans Ogham', 'Segoe UI Historic', var(--display); } .two { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 30px; margin-top: 24px; } .prose { margin-top: 14px; }</style>
