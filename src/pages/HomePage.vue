<script setup>
import { computed } from 'vue'
import { useBookStore } from 'src/stores/book'
import { useEvidenceStore } from 'src/stores/evidence'
import { chapters } from 'src/data/chapters'
import { mysteries } from 'src/data/mysteries'
import { artefacts } from 'src/data/artefacts'
import { sites } from 'src/data/archaeological-sites'
import { museums } from 'src/data/museums'
import { civilizations } from 'src/data/civilizations'
import { pickOfDay } from 'src/composables/useToday'
import { menu } from 'src/layouts/menu'
import DeskScene from 'src/components/story/DeskScene.vue'
import RecordCard from 'src/components/common/RecordCard.vue'
import PhotoPlate from 'src/components/common/PhotoPlate.vue'
import WorldStrip from 'src/components/map/WorldStrip.vue'
import { hasPhoto } from 'src/services/sources/media'
import { recordOf } from 'src/services/records'
import { useL } from 'src/composables/useL'
const book = useBookStore(), ev = useEvidenceStore(), { t, l, date } = useL()
const going = computed(() => book.visited.length > 1)
const withPhoto = mysteries.filter((m) => hasPhoto(m.img))
const mystery = pickOfDay(withPhoto, 1), artefact = pickOfDay(artefacts.filter((a) => hasPhoto(a.id)), 2), civ = pickOfDay(civilizations.filter((c) => c.full), 3)
const hidden = pickOfDay(sites.filter((s) => ['perperikon', 'uluburun', 'nan-madol', 'sveshtari', 'cahokia', 'great-zimbabwe', 'akrotiri', 'derinkuyu', 'lanse-aux-meadows', 'newgrange'].includes(s.id) && hasPhoto(`s-${s.id}`)), 4)
const bulg = [['artefact', 'panagyurishte-treasure'], ['site', 'magura'], ['site', 'sveshtari'], ['artefact', 'varna-gold']].map(([kind, id]) => ({ ...recordOf(kind, id), kind, media: kind === 'site' ? `s-${id}` : id }))
const points = sites.map((s) => s.at)
</script>
<template>
  <q-page>
    <section class="hero"><div class="wrap hg">
      <div class="tx"><h1>{{ t('home.h1') }}</h1><p class="ld">{{ t('home.lead') }}</p>
        <div class="row2"><router-link class="btn main" to="/book">{{ t(going ? 'home.continue' : 'home.start') }}</router-link><router-link class="btn" to="/map">{{ t('home.map') }}</router-link></div>
        <p v-if="going" class="small pr">{{ t('book.chapter') }} {{ book.current.ch }}: {{ l(chapters[book.current.ch - 1].title) }}. {{ t('book.evidence', { a: ev.items.length, b: 23 }) }}</p><p v-else class="small pr">{{ t('home.package') }}</p></div>
      <DeskScene />
    </div></section>

    <section class="wrap sec0"><div class="dh"><h2>{{ t('home.today') }}</h2><span class="muted">{{ date(new Date()) }}</span><router-link to="/today">{{ t('home.challenge') }}</router-link></div>
      <div class="td"><router-link :to="`/mysteries/${mystery.id}`" class="lead"><PhotoPlate :media="mystery.img" :name="l(mystery.name)" ratio="16/10" sizes="(max-width: 860px) 94vw, 640px" decor /><small>{{ t('home.mod') }}</small><h3>{{ l(mystery.name) }}</h3><p>{{ l(mystery.desc) }}</p></router-link>
        <div class="tr"><router-link :to="`/artefacts/${artefact.id}`"><PhotoPlate :media="artefact.id" :name="l(artefact.name)" ratio="1" sizes="130px" decor /><div><small>{{ t('home.aod') }}</small><h3>{{ l(artefact.name) }}</h3><p>{{ l(artefact.sig) }}</p></div></router-link>
          <router-link :to="`/sites/${hidden.id}`"><PhotoPlate :media="`s-${hidden.id}`" :name="l(hidden.name)" ratio="1" sizes="130px" decor /><div><small>{{ t('home.hidden') }}</small><h3>{{ l(hidden.name) }}</h3><p>{{ l(hidden.desc) }}</p></div></router-link>
          <router-link :to="`/civilizations/${civ.id}`"><div><small>{{ t('home.cod') }}</small><h3>{{ l(civ.name) }}</h3><p>{{ l(civ.desc) }}</p></div></router-link></div></div></section>

    <section class="mapb"><WorldStrip :points="points" class="mm" /><div class="wrap"><div class="mt"><h2>{{ t('home.mapT', { a: sites.length, b: museums.length }) }}</h2><p>{{ t('home.mapL') }}</p><router-link class="btn main" to="/map">{{ t('home.map') }}</router-link></div></div></section>

    <section class="wrap sec0"><div class="dh"><h2>{{ t('home.bg') }}</h2><router-link to="/artefacts?tag=bulgaria">{{ t('home.all') }}</router-link></div><div class="grid"><RecordCard v-for="a in bulg" :id="a.id" :key="a.id" :kind="a.kind" :name="a.name" :media="a.media" :line="l(a.date)" /></div></section>

    <section class="band"><div class="wrap"><h2>{{ t('home.index') }}</h2><div class="ix"><section v-for="m in menu" :key="m.id"><h3>{{ t(`nav.g.${m.id}`) }}</h3><router-link v-for="[id, to] in m.items" :key="id" :to="to"><strong>{{ t(`nav.${id}`) }}</strong><span class="small">{{ t(`navd.${id}`) }}</span></router-link></section></div></div></section>
  </q-page>
</template>
<style scoped>
.hero { background: radial-gradient(ellipse 60% 75% at 72% 42%, #7b5a34 0, #4a3322 34%, #221a19 62%, #0d1626 100%); color: #efe6d2; } .hg { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr); gap: clamp(24px, 4vw, 60px); align-items: center; min-height: min(760px, calc(100vh - 66px)); padding-block: 40px; } @media (max-width: 860px) { .hg { grid-template-columns: minmax(0, 1fr); min-height: 0; } }
.hero h1 { color: #f5ecd6; font-size: clamp(2.6rem, 6.4vw, 5rem); line-height: .98; } .ld { font: 400 1.25rem/1.55 var(--prose); margin: 22px 0 28px; max-width: 46ch; color: #e3d8bf; } .hero .btn { color: #f5ecd6; } .hero .btn.main { background: #d0ab62; color: #17130a; } .pr { margin: 18px 0 0; color: #c9bfa8; }
.sec0 { padding-block: clamp(40px, 6vw, 76px); } .dh { display: flex; flex-wrap: wrap; gap: 6px 20px; align-items: baseline; margin-bottom: 24px; } .dh a { margin-left: auto; }
.td { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: 40px; } @media (max-width: 860px) { .td { grid-template-columns: minmax(0, 1fr); } } .td a { text-decoration: none; color: var(--ink); } .td a:hover h3 { color: var(--gold); } .td small { color: var(--gold); display: block; margin-bottom: 4px; font-size: .9rem; } .td p { color: var(--ink2); margin: 6px 0 0; } .lead small { margin-top: 16px; } .lead h3 { font-size: 1.9rem; }
.tr { display: grid; gap: 22px; align-content: start; } .tr a { display: grid; grid-template-columns: 130px minmax(0, 1fr); gap: 18px; border-top: 1px solid var(--rule); padding-top: 20px; } .tr a:first-child { border: 0; padding: 0; } .tr a:last-child { grid-template-columns: 1fr; } .tr p { font-size: .95rem; display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden; }
.mapb { position: relative; min-height: 440px; display: grid; align-items: center; overflow: hidden; background: #0d1626; } .mm { position: absolute; inset: 0; } .mapb .wrap { position: relative; pointer-events: none; } .mt { max-width: 400px; background: color-mix(in srgb, var(--bg) 92%, transparent); padding: 28px; pointer-events: auto; } .mt p { margin: 12px 0 18px; color: var(--ink2); }
.ix { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr)); gap: 30px; margin-top: 26px; } .ix h3 { border-bottom: 1px solid var(--rule); padding-bottom: 8px; } .ix a { display: block; text-decoration: none; color: var(--ink); padding: 9px 0; } .ix a strong { font-weight: 500; } .ix a:hover strong { color: var(--gold); } .ix span { display: block; color: var(--muted); line-height: 1.35; }
</style>
