<script setup>
import { computed, ref, watch } from 'vue'
import { photosOf } from 'src/services/sources/media'
import { useCollectionStore } from 'src/stores/collection'
import { useL } from 'src/composables/useL'
import PhotoPlate from './PhotoPlate.vue'
const props = defineProps({ media: String, name: String, ratio: { type: String, default: '4/3' }, fit: { type: String, default: 'contain' } })
const { t, l } = useL(), col = useCollectionStore()
const list = computed(() => photosOf(props.media)), i = ref(0), zoom = ref(false)
watch(() => props.media, () => { i.value = 0 })
const key = computed(() => `${props.media}:${i.value}`)
</script>
<template>
  <div>
    <button class="open" :aria-label="t('media.zoom')" @click="zoom = true"><PhotoPlate :media="media" :index="i" :name="name" :ratio="ratio" :fit="fit" sizes="(max-width: 900px) 94vw, 700px" eager /></button>
    <div v-if="list.length" class="bar">
      <div v-if="list.length > 1" class="thumbs" role="group" :aria-label="t('media.views')">
        <button v-for="(p, k) in list" :key="k" :class="{ on: k === i }" :aria-label="`${t('media.view')} ${k + 1}`" @click="i = k"><PhotoPlate :media="media" :index="k" :name="name" ratio="1" sizes="64px" decor /></button>
      </div>
      <p class="small muted cap"><strong v-if="list[i].cap">{{ l(list[i].cap) }}. </strong><a :href="list[i].page" target="_blank" rel="noopener">{{ list[i].by || 'Wikimedia Commons' }}</a>, {{ list[i].lic }}
        <button class="lnk" @click="col.togglePhoto(key)"><q-icon :name="col.photos.includes(key) ? 'bookmark' : 'bookmark_border'" /> {{ col.photos.includes(key) ? t('media.saved') : t('media.save') }}</button></p>
    </div>
    <p v-else class="small muted cap">{{ t('media.none') }}</p>
    <q-dialog v-model="zoom" maximized>
      <div class="big" @click.self="zoom = false"><PhotoPlate :media="media" :index="i" :name="name" ratio="auto" fit="contain" credit eager sizes="100vw" class="bigp" />
        <button class="btn x" @click="zoom = false"><q-icon name="close" />{{ t('common.close') }}</button></div>
    </q-dialog>
  </div>
</template>
<style scoped>
.open { border: 0; padding: 0; width: 100%; background: none; cursor: zoom-in; display: block; } .bar { display: grid; gap: 8px; padding-top: 10px; } .thumbs { display: flex; gap: 8px; } .thumbs button { width: 64px; border: 2px solid transparent; padding: 0; background: none; cursor: pointer; } .thumbs .on { border-color: var(--gold); }
.cap { margin: 0; overflow-wrap: anywhere; } .lnk { border: 0; background: none; color: var(--gold); cursor: pointer; padding: 6px; }
.big { background: #070c16; display: grid; place-items: center; padding: 20px; color: #efe6d2; } .bigp { width: min(1100px, 100%); } .bigp :deep(img) { max-height: 82vh; } .bigp :deep(.frame) { background: none; min-height: 50vh; } .x { position: absolute; top: 14px; right: 14px; background: #0d1626; color: #efe6d2; }
</style>
