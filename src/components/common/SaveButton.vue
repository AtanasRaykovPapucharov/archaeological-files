<script setup>
import { useCollectionStore } from 'src/stores/collection'
import { useQuasar } from 'quasar'
import { useL } from 'src/composables/useL'
const props = defineProps({ id: String, round: Boolean })
const col = useCollectionStore(), $q = useQuasar(), { t } = useL()
const go = () => { const on = col.toggle(props.id); $q.notify({ message: t(on ? 'col.savedToast' : 'col.removedToast'), icon: on ? 'bookmark' : 'bookmark_border' }) }
</script>
<template><button :class="round ? 'rb' : 'btn'" :aria-pressed="col.has(id)" :aria-label="t(col.has(id) ? 'col.remove' : 'col.save')" @click="go"><q-icon :name="col.has(id) ? 'bookmark' : 'bookmark_border'" /><template v-if="!round">{{ t(col.has(id) ? 'col.saved' : 'col.save') }}</template></button></template>
<style scoped>.rb { width: 44px; height: 44px; border: 0; background: none; color: var(--gold); cursor: pointer; font-size: 22px; }</style>
