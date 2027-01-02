<script setup>
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useEncyclopediaStore } from 'src/stores/encyclopedia'
import { artefactMap } from 'src/data/artefacts'
import RecordCard from 'src/components/common/RecordCard.vue'
import PhotoPlate from 'src/components/common/PhotoPlate.vue'
import RefLink from 'src/components/common/RefLink.vue'
import SourceList from 'src/components/common/SourceList.vue'
import SelfCheck from 'src/components/encyclopedia/SelfCheck.vue'
import RadiocarbonWidget from 'src/components/encyclopedia/RadiocarbonWidget.vue'
import DendroWidget from 'src/components/encyclopedia/DendroWidget.vue'
import StrataWidget from 'src/components/encyclopedia/StrataWidget.vue'
import NotFound from 'src/components/common/NotFound.vue'
import { useL } from 'src/composables/useL'
const route = useRoute(), router = useRouter(), st = useEncyclopediaStore(), { t, l, d } = useL()
const a = computed(() => st.get(route.params.id)), widgets = { radiocarbon: RadiocarbonWidget, dendro: DendroWidget, strata: StrataWidget }
const sibs = computed(() => st.bySection(a.value.sec)), next = computed(() => sibs.value[(sibs.value.indexOf(a.value) + 1) % sibs.value.length])
onMounted(() => { if (a.value?.civ) router.replace(`/civilizations/${a.value.civ}`) })
</script>
<template>
  <NotFound v-if="!a" to="/encyclopedia" />
  <q-page v-else-if="!a.civ" class="wrap page"><div class="cols"><article><p class="muted"><router-link to="/encyclopedia">{{ t('enc.title') }}</router-link>, {{ t(`enc.s.${a.sec}`) }}</p><h1>{{ l(a.name) }}</h1><p class="in">{{ l(a.intro) }}</p><p class="prose">{{ l(a.body) }}</p><div class="lim"><h2 class="h3">{{ t('enc.limits') }}</h2><p>{{ l(a.limits) }}</p></div><component :is="widgets[a.widget]" v-if="a.widget" class="wd" /><SelfCheck :key="a.id" :article="a" /></article>
      <aside><PhotoPlate v-if="a.arts[0]" :media="a.arts[0]" :name="l(artefactMap[a.arts[0]].name)" ratio="4/3" credit /><h2 class="h3 mt">{{ t('enc.time') }}</h2><dl class="facts"><template v-for="(s, i) in a.steps" :key="i"><dt class="mono">{{ d(s[0]) }}</dt><dd>{{ l(s[1]) }}</dd></template></dl><template v-if="a.mus.length"><h2 class="h3 mt">{{ t('nav.museums') }}</h2><div class="chipbar"><RefLink v-for="m in a.mus" :key="m" kind="museum" :id="m" /></div></template></aside></div>
    <section v-if="a.arts.length" class="sec"><h2>{{ t('enc.arts') }}</h2><div class="grid"><RecordCard v-for="x in a.arts" :id="x" :key="x" kind="artefact" :name="artefactMap[x].name" :media="x" :line="l(artefactMap[x].date)" /></div></section>
    <section class="sec"><h2>{{ t('a.sources') }}</h2><SourceList :sources="a.sources" /></section><p class="sec"><router-link class="btn" :to="`/encyclopedia/${next.id}`">{{ t('enc.next') }}: {{ l(next.name) }}</router-link></p></q-page>
</template>
<style scoped>h1 { margin: 6px 0 14px; } .in { font: 400 1.5rem/1.4 var(--display); color: var(--ink2); max-width: 32ch; max-width: 40ch; } .lim { border-block: 1px solid var(--rule); padding: 16px 0; margin: 24px 0; } .lim p { margin: 6px 0 0; } .wd { margin: 24px 0; } .mt { margin: 26px 0 8px; }</style>
