<script setup>
import { useL } from 'src/composables/useL'
/** Evidence level of a claim. Same five levels everywhere in the app. */
defineProps({ status: String, big: Boolean })
const { t } = useL()
const icon = { established: 'check_circle', research: 'science', 'disputed-reading': 'balance', unverified: 'report_gmailerrorred', legend: 'auto_stories' }
</script>
<template><span class="st" :class="[status, { big }]"><q-icon :name="icon[status]" />{{ t(`status.${status}`) }}</span></template>
<style scoped>
.st { display: inline-flex; align-items: center; gap: 6px; font-size: .86rem; line-height: 1.25; color: var(--c); } .st.big { border: 1.5px solid currentColor; padding: 7px 12px; font-size: .95rem; }
.established { --c: #6fa37c; } .research { --c: #6d9cc4; } .disputed-reading { --c: #d09a3e; } .unverified { --c: #d4707f; } .legend { --c: #a48cc0; }
.body--light .established { --c: #2f6440; } .body--light .research { --c: #2c5a80; } .body--light .disputed-reading { --c: #84560a; } .body--light .unverified { --c: #96263a; } .body--light .legend { --c: #5d4480; }
</style>
