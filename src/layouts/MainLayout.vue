<script setup>
import { defineAsyncComponent, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAppStore } from 'src/stores/app'
import { useDetectiveStore } from 'src/stores/detective'
import { menu } from './menu'
import { useL } from 'src/composables/useL'
/** Search indexes the whole catalogue, so it loads on first use. */
const GlobalSearch = defineAsyncComponent(() => import('src/components/common/GlobalSearch.vue'))
const app = useAppStore(), det = useDetectiveStore(), { t, l } = useL()
const drawer = ref(false), searchUsed = ref(false), route = useRoute(), router = useRouter()
watch(() => app.searchOpen, (v) => { if (v) searchUsed.value = true })
/** Browser tab: the page's own heading, except in the novel, where a scene name would say nothing. */
const title = () => { const h = route.path === '/' ? '' : route.path === '/book' ? t('nav.book') : document.querySelector('#main h1')?.textContent.trim(); document.title = h ? `${h} | ${t('app.title')}` : t('app.title') }
watch(() => app.locale, () => nextTick(title))
const key = (e) => { if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) && !e.target.isContentEditable)) { e.preventDefault(); app.searchOpen = true } }
onMounted(async () => { addEventListener('keydown', key); await router.isReady(); await nextTick(); title(); if (!navigator.connection?.saveData) (window.requestIdleCallback || setTimeout)(() => import('pages/BookPage.vue')) }); onBeforeUnmount(() => removeEventListener('keydown', key))
</script>
<template>
  <q-layout view="hHh lpR fff">
    <a class="skip" href="#main" @click.prevent="$refs.main.focus()">{{ t('nav.skip') }}</a>
    <q-header><div class="wrap hd">
      <router-link to="/" class="brand"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#8c6a3f" /><circle cx="32" cy="32" r="25" fill="#4f7468" /><path d="M41 18a16 16 0 1 0 0 28 20 20 0 0 1 0-28z" fill="#efe6d2" /></svg><span>{{ t('app.title') }}</span></router-link>
      <nav class="top" :aria-label="t('nav.main')">
        <template v-for="m in menu" :key="m.id">
          <button class="tl">{{ t(`nav.g.${m.id}`) }}<q-icon name="expand_more" /><q-menu auto-close :offset="[0, 6]"><q-list class="ml"><q-item v-for="[id, to, icon] in m.items" :key="id" clickable :to="to" exact><q-item-section avatar><q-icon :name="icon" /></q-item-section><q-item-section><strong>{{ t(`nav.${id}`) }}</strong><small class="muted">{{ t(`navd.${id}`) }}</small></q-item-section></q-item></q-list></q-menu></button>
          <router-link v-if="m.id === 'novel'" to="/map" class="tl">{{ t('nav.map') }}</router-link>
        </template>
      </nav>
      <div class="tools">
        <button class="ib" :aria-label="t('search.label')" @click="app.searchOpen = true"><q-icon name="search" /></button>
        <button class="ib tx" :aria-label="t('nav.lang')" @click="app.setLocale(app.locale === 'bg' ? 'en' : 'bg')">{{ app.locale === 'bg' ? 'EN' : 'БГ' }}</button>
        <button class="ib" :aria-label="t(app.theme === 'dark' ? 'nav.light' : 'nav.dark')" @click="app.toggleTheme()"><q-icon :name="app.theme === 'dark' ? 'light_mode' : 'dark_mode'" /></button>
        <router-link to="/profile" class="rk" :aria-label="`${l(det.rank.name)}, ${det.xp} ${t('xp')}`"><span>{{ l(det.rank.name) }}</span><i><b :style="{ width: det.rankProgress * 100 + '%' }" /></i></router-link>
        <button class="ib burger" :aria-label="t('nav.menu')" @click="drawer = !drawer"><q-icon name="menu" /></button>
      </div></div></q-header>
    <q-drawer v-model="drawer" side="right" overlay behavior="mobile" :width="310"><nav class="dr"><router-link to="/map" class="dm" @click="drawer = false"><q-icon name="public" />{{ t('nav.map') }}</router-link><section v-for="m in menu" :key="m.id"><h4>{{ t(`nav.g.${m.id}`) }}</h4><router-link v-for="[id, to, icon] in m.items" :key="id" :to="to" @click="drawer = false"><q-icon :name="icon" />{{ t(`nav.${id}`) }}</router-link></section></nav></q-drawer>
    <q-page-container><div id="main" ref="main" tabindex="-1"><router-view v-slot="{ Component, route }"><transition name="fade" mode="out-in" @enter="title"><component :is="Component" :key="route.path" /></transition></router-view></div></q-page-container>
    <footer class="ft"><div class="wrap"><div><strong>{{ t('app.title') }}</strong><p>{{ t('foot.about') }}</p></div><div><strong>{{ t('foot.factT') }}</strong><p>{{ t('foot.fact') }}</p></div><div class="fl"><router-link to="/photos">{{ t('foot.credits') }}</router-link><router-link to="/timeline">{{ t('nav.timeline') }}</router-link><router-link to="/today">{{ t('nav.today') }}</router-link><router-link to="/journal">{{ t('nav.journal') }}</router-link></div></div></footer>
    <GlobalSearch v-if="searchUsed" />
  </q-layout>
</template>
<style scoped>
.skip { position: absolute; left: -999px; } .skip:focus { left: 12px; top: 8px; z-index: 9999; background: var(--gold); color: var(--goldink); padding: 10px 16px; } #main { outline: 0; }
.hd { display: flex; flex-wrap: nowrap !important; align-items: center; gap: clamp(8px, 2vw, 26px); min-height: 66px; } .brand { display: flex; gap: 12px; align-items: center; color: var(--ink); text-decoration: none; font: 400 1.22rem/1.1 var(--display); } .brand svg { width: 34px; flex: none; } @media (max-width: 420px) { .brand { font-size: 1.05rem; gap: 8px; } .tools .ib { width: 40px; } }
.top { display: flex; gap: 2px; margin-left: auto; } .tl { border: 0; background: none; color: var(--ink2); min-height: 44px; padding: 8px 11px; cursor: pointer; text-decoration: none; display: inline-flex; align-items: center; gap: 2px; font-size: .98rem; white-space: nowrap; } .tl:hover, .tl.router-link-active { color: var(--gold); }
.ml { min-width: 300px; padding: 8px 0; } .ml strong { font-weight: 500; } .ml small { line-height: 1.3; } .ml .q-icon { color: var(--gold); } .ml :deep(.q-item__section--avatar) { min-width: 40px; }
.tools { display: flex; align-items: center; gap: 2px; } .ib { width: 44px; height: 44px; border: 0; background: none; color: var(--ink2); font-size: 22px; cursor: pointer; } .ib.tx { font-size: .98rem; font-weight: 600; } .ib:hover { color: var(--gold); }
.rk { width: 142px; text-decoration: none; color: var(--ink2); font-size: .8rem; line-height: 1.2; margin-left: 8px; } .rk span { display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } .rk i { display: block; height: 4px; background: var(--rule2); margin-top: 6px; } .rk b { display: block; height: 100%; background: var(--gold); }
.burger { display: none; } @media (max-width: 1180px) { .rk { display: none; } } @media (max-width: 1020px) { .top { display: none; } .tools { margin-left: auto; } .burger { display: block; } }
.dr { padding: 20px; } .dr h4 { margin: 20px 0 4px; color: var(--muted); font-size: 1rem; } .dr a { display: flex; align-items: center; gap: 12px; min-height: 44px; color: var(--ink); text-decoration: none; } .dr .q-icon { color: var(--gold); font-size: 20px; } .dr .router-link-exact-active { color: var(--gold); }
.ft { background: #0a1120; color: #c5bfae; padding: 40px 0 48px; } .ft .wrap { display: grid; grid-template-columns: 1.3fr 1.6fr 1fr; gap: 36px; } @media (max-width: 760px) { .ft .wrap { grid-template-columns: 1fr; } } .ft p { margin: 8px 0 0; font-size: .92rem; } .ft strong { color: #efe6d2; font: 400 1.15rem var(--display); } .ft a { color: #d0ab62; } .fl { display: grid; gap: 6px; align-content: start; }
</style>
