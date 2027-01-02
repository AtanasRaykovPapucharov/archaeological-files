<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useMapStore, mapCategories } from 'src/stores/map'
import { civilizations, periods } from 'src/data/civilizations'
import { distance } from 'src/services/map/geo'
import { routeOf } from 'src/services/links'
import { useUserStore } from 'src/stores/user'
import { artefactMap } from 'src/data/artefacts'
import { museumMap } from 'src/data/museums'
import AtlasMap from 'src/components/map/AtlasMap.vue'
import PickSelect from 'src/components/common/PickSelect.vue'
import PhotoPlate from 'src/components/common/PhotoPlate.vue'
import { useL } from 'src/composables/useL'
const map = useMapStore(), user = useUserStore(), route = useRoute(), { t, l, country } = useL()
const atlas = ref(null), failed = ref(false), filters = ref(false), stack = ref([])
const online = process.env.ONLINE_TILES
const cat = { site: '#d0ab62', artefact: '#efe6d2', museum: '#7fa9cf', monument: '#c98f52', cave: '#d4603f', wreck: '#4fb0a6', disputed: '#c48bd0', lost: '#e0526c', custody: '#9fd08c' }
const ic = { site: 'foundation', artefact: 'diamond', museum: 'museum', monument: 'account_balance', cave: 'landscape', wreck: 'sailing', disputed: 'balance', lost: 'search_off', custody: 'inventory_2' }
/** The selected artefact carries the coordinates of its other end, so the map can draw the journey. */
const sel = computed(() => { const p = map.selectedPoint; if (!p) return null; if (p.rec !== 'artefact') return p; const a = artefactMap[p.id], m = museumMap[a.museum]; return { ...p, pair: p.role === 'found' ? m?.at : a.found.at?.precision !== 'region' ? a.found.at : null } })
const art = computed(() => (sel.value?.rec === 'artefact' ? artefactMap[sel.value.id] : null))
const near = computed(() => (sel.value ? map.points.filter((p) => p.rec !== 'museum' && p.role !== 'kept' && p.id !== sel.value.id).map((p) => ({ ...p, km: distance(sel.value.at, p.at) })).sort((a, b) => a.km - b.km).slice(0, 4) : []))
const pick = (p, group) => { map.selected = p.key; stack.value = group || []; if (!group) atlas.value?.fly(p); if (p.rec === 'site') user.visit('site', p.id) }
const uniq = (k) => [...new Set(map.points.map((p) => p[k]).filter(Boolean))]
const opts = computed(() => ({ period: periods.map((p) => [p.id, l(p.name)]), civ: civilizations.filter((c) => map.points.some((p) => p.civ === c.id)).map((c) => [c.id, l(c.name)]), country: uniq('country').map((c) => [c, country(c)]).sort((a, b) => a[1].localeCompare(b[1])), type: uniq('type').map((x) => [x, t(`type.${x}`)]).sort((a, b) => a[1].localeCompare(b[1])) }))
const active = computed(() => ['period', 'civ', 'country', 'type', 'q'].filter((k) => map[k]).length)
const count = (c) => map.points.filter((p) => p.cat === c).length
const rows = computed(() => [...map.visible].sort((a, b) => l(a.name).localeCompare(l(b.name))))
onMounted(() => { const f = route.query.focus; if (f) { const p = map.points.find((x) => x.key === f); if (p) { map.view = 'map'; if (!map.cats.includes(p.cat)) map.toggle(p.cat); map.selected = p.key } } })
</script>
<template>
  <q-page class="wm">
    <div class="ctl">
      <div class="top"><h1>{{ t('map.title') }}</h1><div class="chipbar"><button v-for="v in ['map', 'list']" :key="v" class="chip" :aria-pressed="map.view === v" @click="map.view = v"><q-icon :name="v === 'map' ? 'public' : 'list'" />{{ t(`map.${v}`) }}</button></div></div>
      <q-input v-model="map.q" outlined dense debounce="120" clearable :label="t('map.search')" @clear="map.q = ''"><template #prepend><q-icon name="search" /></template></q-input>
      <div class="cats"><button v-for="c in mapCategories" :key="c" :aria-pressed="map.cats.includes(c)" :class="{ on: map.cats.includes(c) }" :style="{ '--c': cat[c] }" @click="map.toggle(c)"><i><q-icon :name="ic[c]" /></i><span>{{ t(`cat.${c}`) }}</span><small>{{ count(c) }}</small></button></div>
      <button class="btn quiet fb" @click="filters = !filters"><q-icon name="tune" />{{ t('map.filters') }}<template v-if="active"> ({{ active }})</template></button>
      <div v-show="filters" class="fl"><PickSelect v-model="map.period" :label="t('f.period')" :options="opts.period" /><PickSelect v-model="map.civ" :label="t('f.civ')" :options="opts.civ" /><PickSelect v-model="map.country" :label="t('f.country')" :options="opts.country" /><PickSelect v-model="map.type" :label="t('f.type')" :options="opts.type" /><button v-if="active" class="btn quiet" @click="map.clear()">{{ t('f.clear') }}</button></div>
      <p class="small muted" role="status">{{ t('map.shown', { n: map.visible.length }) }}</p>
      <p v-if="map.cats.includes('custody')" class="small muted">{{ t('map.custodyHint') }}</p>
    </div>
    <div v-if="map.view === 'map'" class="stage">
      <AtlasMap v-if="!failed" ref="atlas" :points="map.visible" :selected="sel" :projection="map.projection" :online="map.online" @select="pick" @fail="failed = true" />
      <div v-else class="nofun"><p>{{ t('map.noWebgl') }}</p><button class="btn main" @click="map.view = 'list'">{{ t('map.list') }}</button></div>
      <div v-if="!failed" class="zb"><button :aria-label="t('map.in')" @click="atlas.zoomBy(1)"><q-icon name="add" /></button><button :aria-label="t('map.out')" @click="atlas.zoomBy(-1)"><q-icon name="remove" /></button><button :aria-label="t('map.home')" @click="atlas.home()"><q-icon name="home" /></button><button :aria-label="t(map.projection === 'globe' ? 'map.flat' : 'map.globe')" @click="map.projection = map.projection === 'globe' ? 'mercator' : 'globe'"><q-icon :name="map.projection === 'globe' ? 'map' : 'public'" /></button><button v-if="online" :aria-label="t('map.streets')" :aria-pressed="map.online" @click="map.online = !map.online"><q-icon name="signpost" /></button></div>
      <article v-if="sel" class="info"><button class="cl" :aria-label="t('common.close')" @click="map.selected = null; stack = []"><q-icon name="close" /></button>
        <PhotoPlate :key="sel.key" :media="sel.img" :name="l(sel.name)" ratio="16/9" sizes="340px" decor eager />
        <div class="ib"><p class="small gd"><q-icon :name="ic[sel.cat]" /> {{ t(`cat.${sel.cat}`) }}<template v-if="sel.country">, {{ country(sel.country) }}</template></p><h2>{{ l(sel.name) }}</h2><p class="cut">{{ l(sel.text) }}</p>
          <dl v-if="art" class="facts"><dt>{{ t('a.found') }}</dt><dd>{{ l(art.found.place) }}<small v-if="art.found.at?.precision !== 'exact'" class="muted"> ({{ t(`prec.${art.found.at?.precision || 'unknown'}`) }})</small></dd><dt>{{ t('a.now') }}</dt><dd>{{ museumMap[art.museum] ? l(museumMap[art.museum].name) : t('common.unknown') }}</dd></dl>
          <p v-else-if="sel.at.precision !== 'exact'" class="small muted">{{ t(`prec.${sel.at.precision}`) }}</p>
          <router-link class="btn main" :to="routeOf(sel.rec, sel.id)">{{ t('map.open') }}</router-link>
          <template v-if="stack.length > 1"><h3 class="h4">{{ t('map.same') }}</h3><ul class="plain nr"><li v-for="p in stack" :key="p.key"><button :class="{ cur: p.key === sel.key }" @click="map.selected = p.key">{{ l(p.name) }}</button></li></ul></template>
          <h3 class="h4">{{ t('map.near') }}</h3><ul class="plain nr"><li v-for="p in near" :key="p.key"><button @click="pick(p)">{{ l(p.name) }} <small class="muted">{{ Math.round(p.km) }} {{ t('map.km') }}</small></button></li></ul></div></article>
    </div>
    <div v-else class="list"><div class="lh"><span>{{ t('map.name') }}</span><span>{{ t('f.category') }}</span><span>{{ t('f.country') }}</span><span>{{ t('f.period') }}</span></div><router-link v-for="p in rows" :key="p.key" :to="routeOf(p.rec, p.id)"><strong>{{ l(p.name) }}</strong><span>{{ t(`cat.${p.cat}`) }}</span><span>{{ country(p.country) }}</span><span>{{ p.period ? l(periods.find((x) => x.id === p.period).name) : '' }}</span></router-link><p v-if="!rows.length" class="muted">{{ t('f.none') }}</p></div>
  </q-page>
</template>
<style scoped>
.wm { display: grid; grid-template-columns: 310px minmax(0, 1fr); } .ctl { padding: 22px 20px; display: grid; gap: 14px; align-content: start; background: var(--bg2); } .top { display: grid; gap: 12px; } h1 { font-size: 1.9rem; } .stage { position: relative; height: calc(100vh - 67px); min-height: 520px; position: sticky; top: 67px; }
.cats { display: grid; gap: 2px; } .cats button { display: flex; align-items: center; gap: 10px; border: 0; background: none; color: var(--muted); min-height: 38px; cursor: pointer; text-align: left; padding: 3px; } .cats i { width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; border: 1.5px solid var(--muted); font-size: 15px; } .cats .on { color: var(--ink); } .cats .on i { background: var(--c); border-color: var(--c); color: #0d1626; } .cats small { margin-left: auto; color: var(--muted); } .fl { display: grid; gap: 10px; } .ctl p { margin: 0; }
.zb { position: absolute; left: 14px; top: 14px; display: grid; gap: 1px; } .zb button { width: 44px; height: 44px; border: 0; background: var(--panel); color: var(--ink); font-size: 20px; cursor: pointer; } .zb button:hover, .zb [aria-pressed=true] { background: var(--gold); color: var(--goldink); }
.info { position: absolute; right: 14px; top: 14px; bottom: 34px; width: 340px; overflow: auto; background: var(--panel); box-shadow: 0 16px 40px #0008; } .ib { padding: 18px; } .ib h2 { font-size: 1.5rem; margin-bottom: 10px; } .ib .h4 { margin: 20px 0 4px; } .gd { color: var(--gold); margin-bottom: 6px; } .cut { font-size: .96rem; } .cl { position: absolute; right: 8px; top: 8px; width: 44px; height: 44px; border: 0; border-radius: 50%; background: #0d1626cc; color: #fff; z-index: 2; font-size: 20px; cursor: pointer; } .facts { margin-bottom: 16px; }
.nr li + li { margin: 0; } .nr button { border: 0; background: none; color: var(--ink); text-align: left; padding: 8px 0; cursor: pointer; width: 100%; } .nr button:hover, .cur { color: var(--gold) !important; }
.list { padding: 22px var(--gutter) 60px; } .list a, .lh { display: grid; grid-template-columns: 2fr 1.1fr 1fr 1fr; gap: 14px; padding: 12px 0; border-top: 1px solid var(--rule2); text-decoration: none; color: var(--ink); } .lh { color: var(--muted); border: 0; } .list a:hover strong { color: var(--gold); } .list strong { font-weight: 500; } .list a span { color: var(--ink2); }
.nofun { padding: 60px 30px; }
@media (max-width: 860px) { .wm { grid-template-columns: minmax(0, 1fr); } .stage { height: 78vh; position: relative; top: 0; } .cats { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } .cats span { overflow-wrap: anywhere; } .info { left: 10px; right: 10px; top: auto; bottom: 10px; width: auto; max-height: 56%; } .list a, .lh { grid-template-columns: 1.6fr 1fr; } .list a span:nth-child(n+3), .lh span:nth-child(n+3) { display: none; } }
@media (max-width: 480px) { .cats { grid-template-columns: minmax(0, 1fr); } }
</style>
