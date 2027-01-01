<script setup>
import { computed, ref } from 'vue'
import { useQuasar } from 'quasar'
import { useCollectionStore } from 'src/stores/collection'
import { civMap } from 'src/data/civilizations'
import { photosOf } from 'src/services/sources/media'
import { useUserStore } from 'src/stores/user'
import RecordCard from 'src/components/common/RecordCard.vue'
import SaveButton from 'src/components/common/SaveButton.vue'
import EmptyState from 'src/components/common/EmptyState.vue'
import PhotoPlate from 'src/components/common/PhotoPlate.vue'
import { useL } from 'src/composables/useL'
const $q = useQuasar(), col = useCollectionStore(), user = useUserStore(), { t, l } = useL(), gal = ref(null), edit = ref(null), note = ref('')
const cur = computed(() => col.galleries.find((g) => g.id === gal.value)), shown = computed(() => (cur.value ? col.items.filter((a) => cur.value.items.includes(a.id)) : col.items))
const groups = computed(() => { const m = new Map(); for (const a of shown.value) { const k = a.civ || 'none'; m.set(k, [...(m.get(k) || []), a]) } return [...m] })
const ask = (title, model, ok) => $q.dialog({ title, prompt: { model, type: 'text', maxlength: 60, isValid: (v) => v.trim().length > 1 }, cancel: t('common.cancel'), ok: t('common.save') }).onOk(ok)
const del = () => $q.dialog({ title: t('col.delQ'), message: t('col.delT'), cancel: t('common.cancel'), ok: t('common.delete') }).onOk(() => { col.removeGallery(gal.value); gal.value = null })
const openEdit = (a) => { edit.value = a; note.value = col.notes[a.id] || '' }
const saveNote = () => { col.note(edit.value.id, note.value); edit.value = null; $q.notify({ message: t('col.noteSaved'), icon: 'edit_note' }) }
const pics = computed(() => col.photos.map((k) => { const [key, i] = k.split(':'); return { k, key, i: +i, p: photosOf(key)[+i] } }).filter((x) => x.p))
</script>
<template>
  <q-page class="wrap page"><header class="head"><h1>{{ t('col.title') }}</h1><p>{{ t('col.lead') }}</p></header>
    <EmptyState v-if="!col.items.length" :title="t('col.empty')" :text="t('col.emptyT')" icon="bookmark_border"><router-link class="btn main" to="/artefacts">{{ t('col.browse') }}</router-link></EmptyState>
    <template v-else><div class="chipbar"><button class="chip" :aria-pressed="!gal" @click="gal = null">{{ t('common.all') }} ({{ col.items.length }})</button><button v-for="g in col.galleries" :key="g.id" class="chip" :aria-pressed="gal === g.id" @click="gal = g.id">{{ g.name }} ({{ g.items.length }})</button><button class="chip" @click="ask(t('col.newG'), '', (v) => { gal = col.createGallery(v).id })"><q-icon name="add" />{{ t('col.newG') }}</button></div>
      <div v-if="cur" class="row2 gh"><button class="btn quiet" @click="ask(t('col.rename'), cur.name, (v) => col.renameGallery(cur.id, v))">{{ t('col.rename') }}</button><button class="btn quiet" @click="del">{{ t('common.delete') }}</button></div><p v-if="cur && !shown.length" class="muted">{{ t('col.gEmpty') }}</p>
      <section v-for="[c, list] in groups" :key="c" class="sec"><h2>{{ civMap[c] ? l(civMap[c].name) : t('col.noCiv') }}</h2><div class="grid"><RecordCard v-for="a in list" :id="a.id" :key="a.id" kind="artefact" :name="a.name" :media="a.id" :line="col.notes[a.id] || l(a.date)"><button class="chip" @click="openEdit(a)">{{ t('col.manage') }}</button><SaveButton :id="a.id" round /></RecordCard></div></section></template>
    <section v-if="pics.length" class="sec"><h2>{{ t('col.photos') }}</h2><div class="grid"><div v-for="x in pics" :key="x.k"><PhotoPlate :media="x.key" :index="x.i" :name="x.p.title" credit /><button class="chip" @click="col.togglePhoto(x.k)">{{ t('col.remove') }}</button></div></div></section>
    <p class="sec small muted">{{ t('col.track', { n: user.seenOf('artefact').length }) }}</p>
    <q-dialog :model-value="!!edit" @update:model-value="edit = null"><q-card v-if="edit" class="dl"><h3>{{ l(edit.name) }}</h3><q-input v-model="note" outlined autogrow type="textarea" maxlength="600" :label="t('col.note')" /><div v-if="col.galleries.length"><p class="muted small">{{ t('col.inG') }}</p><div class="chipbar"><button v-for="g in col.galleries" :key="g.id" class="chip" :aria-pressed="g.items.includes(edit.id)" @click="col.toggleIn(g.id, edit.id)">{{ g.name }}</button></div></div><p v-else class="small muted">{{ t('col.noG') }}</p><div class="row2"><button class="btn main" @click="saveNote">{{ t('common.save') }}</button><button class="btn quiet" @click="edit = null">{{ t('common.cancel') }}</button></div></q-card></q-dialog></q-page>
</template>
<style scoped>.gh { margin-top: 14px; } .dl { width: 480px; max-width: 94vw; padding: 24px; display: grid; gap: 16px; } .dl p { margin: 0 0 8px; }</style>
