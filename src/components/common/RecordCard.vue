<script setup>
import { routeOf } from 'src/services/links'
import PhotoPlate from './PhotoPlate.vue'
import StatusStamp from './StatusStamp.vue'
import { useL } from 'src/composables/useL'
/** Museum-plate card: picture, name, one line, evidence level. */
defineProps({ kind: String, id: String, name: [Object, String], media: String, line: String, status: String, ratio: { type: String, default: '4/3' }, level: { type: Number, default: 3 } })
const { l } = useL()
</script>
<template>
  <article class="rc"><router-link :to="routeOf(kind, id)" class="a"><PhotoPlate :media="media" :name="l(name)" :ratio="ratio" decor /><component :is="`h${level}`" class="h3">{{ l(name) }}</component></router-link>
    <p v-if="line" class="small">{{ line }}</p><div class="ft"><StatusStamp v-if="status" :status="status" /><slot /></div></article>
</template>
<style scoped>
.rc { display: flex; flex-direction: column; padding: 4px; margin: -4px; content-visibility: auto; contain-intrinsic-size: auto 330px; } .a { text-decoration: none; color: var(--ink); } .a :deep(img) { transition: opacity .3s, transform .5s; } .a:hover :deep(img) { transform: scale(1.03); } .a:hover .h3 { color: var(--gold); }
.h3 { padding-top: 12px; } p { margin: 5px 0 0; color: var(--ink2); } .ft { margin-top: auto; padding-top: 8px; display: flex; flex-wrap: wrap; gap: 8px; align-items: center; justify-content: space-between; }
</style>
