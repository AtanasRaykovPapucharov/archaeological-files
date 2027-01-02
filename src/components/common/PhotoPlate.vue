<script setup>
import { computed, ref, watch, watchEffect } from 'vue'
import { photosOf } from 'src/services/sources/media'
import { useL } from 'src/composables/useL'
/** One photograph with credit. `decor` is for cards whose heading already names the picture. When no file can be shown, a clearly drawn cover takes its place, never a fake photo. */
const props = defineProps({ media: String, index: { type: Number, default: 0 }, name: String, ratio: { type: String, default: '4/3' }, credit: Boolean, decor: Boolean, sizes: { type: String, default: '(max-width: 560px) 92vw, 320px' }, fit: { type: String, default: 'cover' }, eager: Boolean })
const emit = defineEmits(['blank'])
const { t, l } = useL()
const photo = computed(() => (props.media ? photosOf(props.media)[props.index] : null))
const failed = ref(false), loaded = ref(false)
watch(() => photo.value?.src, () => { failed.value = false; loaded.value = false })
const show = computed(() => photo.value?.src && !failed.value)
watchEffect(() => { if (!show.value) emit('blank') })
/** The stand-in names the kind of thing that is missing, so an empty plate still reads correctly. */
const covers = {
  s: 'M12 84h76M20 84V38h12v46M68 84V38h12v46M14 38V26h72v12zM44 84V60h12v24',
  m: 'M10 84h80M16 84v-6h68v6M14 38l36-22 36 22zM22 44v28M36 44v28M50 44v28M64 44v28M78 44v28',
  p: 'M50 14c12 0 19 9 19 22s-8 24-19 24-19-11-19-24 7-22 19-22zM14 88c2-18 14-26 28-29 5 5 11 5 16 0 14 3 26 11 28 29z',
  y: 'M22 14h56v72H22zM32 28h36M32 40h36M32 52h24M32 64h36M32 76h16',
  a: 'M50 12c9 0 11 7 9 14 12 4 20 15 20 29 0 17-11 28-16 32H37c-5-4-16-15-16-32 0-14 8-25 20-29-2-7 0-14 9-14zM24 48h52M22 58h56'
}
const cover = computed(() => covers[/^([smpy])-/.exec(props.media || '')?.[1] || 'a'])
const hue = computed(() => [...(props.media || props.name || 'x')].reduce((n, c) => n + c.charCodeAt(0), 0) % 4)
</script>
<template>
  <figure class="plate">
    <div class="frame" :class="[`h${hue}`, { contain: show && fit === 'contain' }]" :style="{ aspectRatio: ratio }">
      <img v-if="show" :src="photo.src" :srcset="photo.srcset" :sizes="photo.srcset && sizes" :alt="decor ? '' : name" :width="photo.w" :height="photo.h" :style="{ objectFit: fit }" :class="{ on: loaded }" :loading="eager ? 'eager' : 'lazy'" :fetchpriority="eager ? 'high' : undefined" decoding="async" @load="loaded = true" @error="failed = true">
      <div v-else class="cover" :role="decor ? undefined : 'img'" :aria-label="decor ? undefined : name" :aria-hidden="decor || undefined">
        <svg viewBox="0 0 100 100" aria-hidden="true"><path :d="cover" /></svg>
      </div>
    </div>
    <figcaption v-if="credit && photo" class="small muted">
      <template v-if="photo.cap">{{ l(photo.cap) }}. </template><template v-if="!show">{{ t('media.notHere') }} </template>
      <a :href="photo.page" target="_blank" rel="noopener">{{ photo.by || 'Wikimedia Commons' }}</a>, {{ photo.lic }}
    </figcaption>
    <figcaption v-else-if="credit" class="small muted">{{ t('media.none') }}</figcaption>
  </figure>
</template>
<style scoped>
.plate { margin: 0; } .frame { position: relative; overflow: hidden; background: #22304a; } .frame img { width: 100%; height: 100%; opacity: 0; transition: opacity .3s; } .frame img.on { opacity: 1; }
.h0 { background: #2c3d4f; } .h1 { background: #4a2532; } .h2 { background: #51432b; } .h3 { background: #2f433f; } .frame.contain { background: var(--bg2); }
.cover { position: absolute; inset: 0; display: grid; place-items: center; } .cover svg { height: min(62%, 190px); fill: none; stroke: #d9c48f; stroke-width: 1.4; opacity: .75; }
figcaption { padding-top: 8px; font-size: .82rem; overflow-wrap: anywhere; }
</style>
