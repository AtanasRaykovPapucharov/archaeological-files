<script setup>
/** Drawn portrait of a fictional character. */
defineProps({ look: Object, name: String })
const uid = Math.random().toString(36).slice(2, 7)
</script>
<template>
  <svg viewBox="0 0 200 240" role="img" :aria-label="name">
    <defs><linearGradient :id="'b' + uid" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8c7f68" /><stop offset="1" stop-color="#4b4436" /></linearGradient><clipPath :id="'f' + uid"><path d="M66 92c0-30 14-46 34-46s34 16 34 46c0 30-16 56-34 56S66 122 66 92z" /></clipPath></defs>
    <rect width="200" height="240" :fill="`url(#b${uid})`" />
    <path v-if="look.hair === 'long'" d="M56 96c-4-44 18-66 46-66s48 22 44 66c-2 30 6 56 12 74H44c6-18 14-44 12-74z" fill="#2a1a17" />
    <path v-if="look.hair === 'bob'" d="M58 96c-4-40 14-62 42-62s46 22 42 62c0 16 2 28 2 36H56c0-8 2-20 2-36z" fill="#c9b27d" />
    <path d="M84 138h32v34H84z" :fill="look.tone" /><path d="M84 146c10 10 22 10 32 0v14c-10 8-22 8-32 0z" fill="#000" opacity=".18" />
    <path d="M18 240c2-44 26-62 64-72l18 16 18-16c38 10 62 28 64 72z" :fill="look.cloth" /><path d="M118 168c38 10 62 28 64 72h-70z" fill="#000" opacity=".2" />
    <path d="M66 92c0-30 14-46 34-46s34 16 34 46c0 30-16 56-34 56S66 122 66 92z" :fill="look.tone" />
    <g :clip-path="`url(#f${uid})`"><path d="M104 40h40v120h-34c10-20 8-60-6-120z" fill="#000" opacity=".16" /><path v-if="look.age > 1" d="M74 112c6 8 8 14 8 22M126 112c-6 8-8 14-8 22M82 66h34M84 73h30" stroke="#000" opacity=".22" fill="none" stroke-width="1.5" /></g>
    <g fill="#1d1712"><ellipse cx="86" cy="96" rx="4" ry="3" /><ellipse cx="114" cy="96" rx="4" ry="3" /></g>
    <path d="M78 87c5-4 11-4 16-1M106 86c5-3 11-3 16 1" stroke="#2a1f17" stroke-width="3" fill="none" stroke-linecap="round" /><path d="M100 98l-4 16h8" stroke="#000" opacity=".35" fill="none" stroke-width="2" /><path d="M90 128c6 3 14 3 20 0" stroke="#6d2a2a" stroke-width="3" fill="none" stroke-linecap="round" />
    <path v-if="look.hair === 'bald'" d="M64 96c-4-10-2-20 2-26 2 10 1 18 1 26zM136 96c4-10 2-20-2-26-2 10-1 18-1 26z" fill="#b9b2a4" />
    <path v-if="look.hair === 'side'" d="M64 84c-2-30 14-46 38-46 22 0 36 14 34 44-6-14-16-22-26-24-16 10-34 8-46 26z" fill="#6e6254" />
    <path v-if="look.hair === 'crop'" d="M65 82c0-28 14-42 35-42s35 14 35 42c-4-12-8-18-14-22H79c-6 4-10 10-14 22z" fill="#8a6b3c" />
    <path v-if="look.hair === 'long'" d="M64 92c0-34 16-50 36-50s36 16 36 50c-4-16-12-28-24-34-14 16-36 14-48 34z" fill="#2a1a17" />
    <path v-if="look.hair === 'bob'" d="M64 92c0-34 16-50 36-50s36 16 36 50c-6-16-16-26-36-28-20 2-30 12-36 28z" fill="#d6c08b" />
    <g v-if="look.hair === 'bun'" fill="#77716a"><circle cx="100" cy="30" r="15" /><path d="M64 88c0-32 16-48 36-48s36 16 36 48c-6-16-18-24-36-24s-30 8-36 24z" /></g>
    <g v-if="look.prop === 'glasses'" fill="none" stroke="#d0ab62" stroke-width="2.5"><circle cx="86" cy="96" r="11" /><circle cx="114" cy="96" r="11" /><path d="M97 95h6" /></g>
    <path v-if="look.prop === 'scarf'" d="M74 160c16 12 36 12 52 0l8 18c-20 14-48 14-68 0z" fill="#9d3a4b" /><path v-if="look.prop === 'tie'" d="M100 184l-9 9 5 47h8l5-47z" fill="#a98152" />
    <path v-if="look.prop === 'collar'" d="M80 166l20 18-16 18-14-30zM120 166l-20 18 16 18 14-30z" fill="#d8d2c4" /><g v-if="look.prop === 'brooch'"><circle cx="74" cy="196" r="9" fill="#d0ab62" /><path d="M78 190a8 8 0 1 0 0 12 9 9 0 0 1 0-12z" fill="#4a2c24" /></g>
    <path v-if="look.prop === 'necklace'" d="M76 168c8 22 40 22 48 0" stroke="#efe6d2" stroke-width="5" stroke-dasharray="1 8" stroke-linecap="round" fill="none" />
  </svg>
</template>
<style scoped>svg { width: 100%; height: auto; display: block; }</style>
