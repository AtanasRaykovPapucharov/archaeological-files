<script setup>
import { computed, ref } from 'vue'
import { useQuasar } from 'quasar'
import { useUserStore } from 'src/stores/user'
import { useAppStore } from 'src/stores/app'
import { useDetectiveStore } from 'src/stores/detective'
import { useEvidenceStore } from 'src/stores/evidence'
import { useBookStore } from 'src/stores/book'
import { useAchievementStore } from 'src/stores/achievement'
import { ranks } from 'src/data/achievements'
import { evidence } from 'src/data/investigations'
import { mysteries } from 'src/data/mysteries'
import { sites } from 'src/data/archaeological-sites'
import { storage } from 'src/services/storage'
import { useL } from 'src/composables/useL'
const $q = useQuasar(), user = useUserStore(), app = useAppStore(), det = useDetectiveStore(), ev = useEvidenceStore(), book = useBookStore(), ach = useAchievementStore(), { t, l } = useL()
const paste = ref(''), stats = computed(() => [['cases', `${det.casesSolved()} / 3`], ['acc', det.accuracy == null ? t('pr.noAcc') : `${det.accuracy}%`], ['ev', `${ev.everItems.length} / ${evidence.length}`], ['end', `${book.endings.length} / 5`], ['mys', `${user.seenOf('mystery').length} / ${mysteries.length}`], ['loc', `${user.seenOf('site').length} / ${sites.length}`]])
const copy = async () => { const s = user.exportSave(); try { await navigator.clipboard.writeText(s); $q.notify({ message: t('pr.copied'), icon: 'content_copy' }) } catch { paste.value = s; $q.notify({ message: t('pr.copyManual'), icon: 'info' }) } }
const load = () => { try { user.importSave(paste.value); location.reload() } catch { $q.notify({ message: t('pr.bad'), icon: 'error_outline' }) } }
const wipe = () => $q.dialog({ title: t('pr.wipeQ'), message: t('pr.wipeT'), cancel: t('common.cancel'), ok: t('pr.wipe') }).onOk(() => { storage.clear(); location.reload() })
</script>
<template>
  <q-page class="wrap page"><div class="tp"><div><p class="muted">{{ user.name || t('pr.anon') }}</p><h1>{{ l(det.rank.name) }}</h1><p>{{ det.xp }} {{ t('xp') }}<template v-if="det.nextRank">, {{ t('pr.next', { n: det.nextRank.xp - det.xp, r: l(det.nextRank.name) }) }}</template></p><div class="bar"><b :style="{ width: det.rankProgress * 100 + '%' }" /></div><ol class="rk"><li v-for="(r, i) in ranks" :key="i" :class="{ on: i <= det.rankIndex }">{{ l(r.name) }}</li></ol></div>
      <dl class="st"><div v-for="[k, v] in stats" :key="k"><dd>{{ v }}</dd><dt>{{ t(`pr.${k}`) }}</dt></div></dl></div>
    <section class="sec"><h2>{{ t('pr.ach', { a: ach.count, b: ach.progress.length }) }}</h2><div class="ac"><article v-for="a in ach.progress" :key="a.id" :class="{ on: a.at }"><i><q-icon :name="a.icon" /></i><div><h3>{{ l(a.name) }}</h3><p class="small">{{ l(a.text) }}</p><div v-if="!a.at && a.goal > 1" class="bar"><b :style="{ width: (a.now / a.goal) * 100 + '%' }" /></div><span v-if="!a.at && a.goal > 1" class="small muted">{{ a.now }} / {{ a.goal }}</span></div></article></div></section>
    <section class="sec cols"><div class="set"><h2>{{ t('pr.settings') }}</h2><q-input v-model="user.name" outlined maxlength="40" :label="t('pr.name')" /><div class="chipbar"><button class="chip" :aria-pressed="app.locale === 'bg'" @click="app.setLocale('bg')">Български</button><button class="chip" :aria-pressed="app.locale === 'en'" @click="app.setLocale('en')">English</button><button class="chip" @click="app.toggleTheme()">{{ t(app.theme === 'dark' ? 'nav.light' : 'nav.dark') }}</button></div></div>
      <div class="set"><h2>{{ t('pr.save') }}</h2><p class="small">{{ t('pr.saveT') }}</p><button class="btn" @click="copy"><q-icon name="content_copy" />{{ t('pr.copy') }}</button><q-input v-model="paste" outlined type="textarea" rows="3" :label="t('pr.paste')" /><div class="row2"><button class="btn quiet" :disabled="!paste.trim()" @click="load">{{ t('pr.load') }}</button><button class="btn quiet" @click="wipe">{{ t('pr.wipe') }}</button></div></div></section></q-page>
</template>
<style scoped>.tp { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr)); gap: 44px; align-items: end; } .tp p { margin: 8px 0; } .bar { height: 6px; background: var(--rule2); margin: 8px 0; } .bar b { display: block; height: 100%; background: var(--gold); } .rk { display: flex; flex-wrap: wrap; gap: 4px 18px; list-style: none; padding: 0; margin: 12px 0 0; font-size: .88rem; color: var(--muted); } .rk .on { color: var(--gold); } .st { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; margin: 0; } .st div { display: flex; flex-direction: column-reverse; justify-content: flex-end; border-top: 1px solid var(--rule); padding-top: 10px; } .st dd { margin: 0; font: 400 1.7rem/1.1 var(--display); } .st dt { color: var(--muted); font-size: .9rem; }
.ac { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr)); gap: 24px; } .ac article { display: flex; gap: 14px; color: var(--muted); } .ac h3 { font-size: 1.15rem; color: inherit; } .ac p { margin: 4px 0; } .ac i { width: 52px; height: 52px; border-radius: 50%; border: 2px dashed var(--rule); display: grid; place-items: center; font-size: 24px; flex: none; } .ac .on { color: var(--ink); } .on i { background: radial-gradient(circle at 35% 30%, #e3c98e, #8c6a3f); color: #17130a; border: 0; } .set { display: grid; gap: 14px; align-content: start; justify-items: start; } .set .q-field { width: 100%; }</style>
