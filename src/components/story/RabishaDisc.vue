<script setup>
/** The fictional disc of the novel: thirteen dancers beneath a crescent. Drawn for this book, modelled on no real object. */
const uid = Math.random().toString(36).slice(2, 7)
const dancers = Array.from({ length: 13 }, (_, i) => (i * 360) / 13)
const dots = Array.from({ length: 28 }, (_, i) => (i * 360) / 28)
</script>
<template>
  <svg viewBox="0 0 400 400" role="img" aria-label="">
    <defs>
      <radialGradient :id="`m${uid}`" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#8fa58c" /><stop offset=".5" stop-color="#55756a" /><stop offset="1" stop-color="#26403d" /></radialGradient>
      <linearGradient :id="`s${uid}`" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbf4de" /><stop offset="1" stop-color="#bfb18c" /></linearGradient>
      <filter :id="`r${uid}`"><feTurbulence type="fractalNoise" baseFrequency=".035 .05" numOctaves="4" seed="8" /><feColorMatrix values="0 0 0 0 .12  0 0 0 0 .2  0 0 0 0 .18  0 0 0 1.5 -.62" /><feComposite in2="SourceGraphic" operator="in" /></filter>
    </defs>
    <circle cx="200" cy="200" r="194" fill="#6d4f2a" /><circle cx="200" cy="200" r="188" :fill="`url(#m${uid})`" /><circle cx="200" cy="200" r="188" fill="#000" :filter="`url(#r${uid})`" opacity=".8" />
    <circle cx="200" cy="200" r="166" fill="none" stroke="#bfb18c" stroke-width="1.5" opacity=".7" /><circle cx="200" cy="200" r="96" fill="none" stroke="#bfb18c" stroke-width="1.5" opacity=".7" />
    <circle v-for="a in dots" :key="'d' + a" cx="200" cy="23" r="4.4" :fill="`url(#s${uid})`" :transform="`rotate(${a} 200 200)`" />
    <g :fill="`url(#s${uid})`" :stroke="`url(#s${uid})`" stroke-linecap="round" stroke-linejoin="round">
      <g v-for="a in dancers" :key="a" :transform="`rotate(${a} 200 200) translate(200 69)`">
        <circle cx="0" cy="-20" r="5.4" stroke="none" /><path d="M0-14 C-3-8-4-4-3 0 L-12 20 H12 L3 0 C4-4 3-8 0-14Z" stroke="none" /><path d="M-2-9 L-14-18 L-11-29 M2-9 L14-18 L11-29" fill="none" stroke-width="3" /><path d="M-5 20 V29 M5 20 V29" fill="none" stroke-width="3" />
      </g>
      <path d="M232 150a56 56 0 1 0 0 100 64 64 0 0 1 0-100z" stroke="none" /><circle cx="236" cy="200" r="9" stroke="none" />
    </g>
    <path d="M52 92A188 188 0 0 1 150 19" fill="none" stroke="#fff" stroke-width="5" opacity=".22" stroke-linecap="round" />
  </svg>
</template>
<style scoped>svg { width: 100%; height: auto; display: block; }</style>
