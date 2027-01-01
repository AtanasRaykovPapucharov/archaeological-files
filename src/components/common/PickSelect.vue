<script setup>
/** Labelled select with a clear button; options are [value, label] pairs. */
defineProps({ modelValue: [String, null], label: String, options: Array })
defineEmits(['update:modelValue'])
</script>
<template><q-select outlined dense options-dense clearable emit-value map-options behavior="menu" :model-value="modelValue" :label="label" :options="options.map(([value, label]) => ({ value, label }))" @update:model-value="$emit('update:modelValue', $event ?? null)" /></template>
