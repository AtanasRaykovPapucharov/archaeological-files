<script setup>defineProps({ title: String, text: String, icon: { type: String, default: 'folder_open' }, page: Boolean })</script>
<template><div class="es"><q-icon :name="icon" size="40px" /><component :is="page ? 'h1' : 'h2'" :class="{ h3: !page }">{{ title }}</component><p>{{ text }}</p><slot /></div></template>
<style scoped>.es { display: grid; justify-items: start; gap: 8px; padding: var(--s5) var(--s4); border: 1px dashed var(--rule); } .es .q-icon { color: var(--gold); } p { margin: 0 0 8px; color: var(--ink2); max-width: 56ch; }</style>
