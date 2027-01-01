<script setup>
import { computed } from 'vue'
import { routeOf } from 'src/services/links'
import { recordOf } from 'src/services/records'
import { useL } from 'src/composables/useL'
const props = defineProps({ kind: String, id: String, icon: Boolean })
const { l } = useL()
const rec = computed(() => recordOf(props.kind, props.id))
const icons = { artefact: 'diamond', site: 'place', museum: 'museum', mystery: 'help_center', crime: 'gavel', article: 'menu_book', person: 'person', symbol: 'translate', civilization: 'language' }
</script>
<template><router-link v-if="rec" class="chip" :to="routeOf(kind, id)"><q-icon v-if="icon !== false" :name="icons[kind]" />{{ l(rec.name) }}</router-link></template>
