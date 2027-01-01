<script setup>
import { computed } from 'vue'
import { useMysteryStore } from 'src/stores/mystery'
import { daily } from 'src/data/challenges'
import { mysteries } from 'src/data/mysteries'
import { artefacts } from 'src/data/artefacts'
import { civilizations } from 'src/data/civilizations'
import { people } from 'src/data/people'
import { crimes } from 'src/data/crimes'
import { pickOfDay, dayNumber } from 'src/composables/useToday'
import RecordCard from 'src/components/common/RecordCard.vue'
import { hasPhoto } from 'src/services/sources/media'
import { useL } from 'src/composables/useL'
const st = useMysteryStore(), { t, l, date } = useL(), q = pickOfDay(daily, 6), ans = computed(() => st.today)
const week = computed(() => Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; return { k, d, r: st.daily[k] } }))
const day = dayNumber()
const cards = [['mystery', pickOfDay(mysteries.filter((m) => hasPhoto(m.img)), 1, day), 'mod'], ['artefact', pickOfDay(artefacts.filter((a) => hasPhoto(a.id)), 2, day), 'aod'], ['person', pickOfDay(people, 5, day), 'pod'], ['crime', pickOfDay(crimes.filter((c) => hasPhoto(c.img)), 3, day), 'crod']]
const civ = pickOfDay(civilizations.filter((c) => c.full), 3, day)
const media = (k, r) => (k === 'artefact' ? r.id : r.img)
</script>
<template>
  <q-page class="wrap page"><header class="head"><h1>{{ t('td.title') }}</h1><p>{{ date(new Date()) }}</p></header>
    <section class="ch"><h2>{{ l(q.q) }}</h2><div class="op"><button v-for="(o, i) in q.o" :key="i" :disabled="!!ans" :class="{ ok: ans && i === q.a, no: ans && ans.i === i && !ans.ok }" @click="st.answerDaily(i, i === q.a)">{{ l(o) }}</button></div><p role="status">{{ ans ? `${t(ans.ok ? 'enc.right' : 'td.wrong')} ${l(q.why)}` : t('td.once') }}</p><div class="wk"><span v-for="w in week" :key="w.k" :class="w.r ? (w.r.ok ? 'y' : 'n') : ''" :title="date(w.d)">{{ w.d.getDate() }}</span></div></section>
    <div class="grid sec"><div v-for="[k, r, lab] in cards" :key="k"><p class="gd">{{ t(`home.${lab}`) }}</p><RecordCard :id="r.id" :kind="k" :name="r.name" :media="media(k, r) || 'none'" :line="l(r.desc || r.bio || r.object)" /></div></div>
    <p class="sec">{{ t('home.cod') }}: <router-link :to="`/civilizations/${civ.id}`">{{ l(civ.name) }}</router-link></p></q-page>
</template>
<style scoped>.ch { background: var(--wine); color: #fbeee9; padding: clamp(22px, 4vw, 44px); } .ch h2 { color: #fff; max-width: 26ch; } .op { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr)); gap: 10px; margin: 22px 0 16px; } .op button { min-height: 56px; border: 1px solid #fff7; background: none; color: #fff; cursor: pointer; padding: 10px; } .op button:not(:disabled):hover { background: #fff2; } .op .ok { background: #2f6440; } .op .no { background: #2a0a12; text-decoration: line-through; } .ch p { margin: 0 0 18px; } .wk { display: flex; gap: 6px; } .wk span { width: 34px; height: 34px; display: grid; place-items: center; border: 1px solid #fff5; font-size: .88rem; } .wk .y { background: #2f6440; } .wk .n { background: #2a0a12; } .gd { color: var(--gold); margin: 0 0 8px; }</style>
