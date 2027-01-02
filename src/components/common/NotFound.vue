<script setup>
import EmptyState from './EmptyState.vue'
import { useL } from 'src/composables/useL'
defineProps({ to: { type: String, default: '/' } })
const { t } = useL()
</script>
<template><q-page class="wrap page"><EmptyState page :title="t('nf.title')" :text="t('nf.text')" icon="travel_explore"><router-link class="btn main" :to="to">{{ t('nf.back') }}</router-link></EmptyState></q-page></template>
