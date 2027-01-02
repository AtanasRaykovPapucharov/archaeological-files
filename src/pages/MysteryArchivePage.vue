<script setup>
import { computed, ref } from 'vue'
import { useMysteryStore } from 'src/stores/mystery'
import { useUserStore } from 'src/stores/user'
import { fold } from 'src/services/search'
import RecordCard from 'src/components/common/RecordCard.vue'
import { useL } from 'src/composables/useL'
const st = useMysteryStore(), user = useUserStore(), { t, l } = useL(), cls = ref(null), q = ref('')
const levels = ['research', 'disputed-reading', 'unverified', 'legend']
const rows = computed(() => st.all.filter((m) => (!cls.value || m.cls === cls.value) && (!q.value || fold(`${m.name.bg} ${m.name.en} ${m.desc.bg} ${m.desc.en}`).includes(fold(q.value)))))
</script>
<template>
  <q-page class="wrap page"><header class="head"><h1>{{ t('mys.title') }}</h1><p>{{ t('mys.lead') }}</p></header>
    <dl class="key"><div v-for="k in ['established', ...levels]" :key="k"><dt>{{ t(`status.${k}`) }}</dt><dd>{{ t(`statusd.${k}`) }}</dd></div></dl>
    <div class="fs"><q-input v-model="q" outlined dense debounce="120" clearable :label="t('mys.search')" @clear="q = ''" /><div class="chipbar"><button class="chip" :aria-pressed="!cls" @click="cls = null">{{ t('common.all') }}</button><button v-for="k in levels" :key="k" class="chip" :aria-pressed="cls === k" @click="cls = k">{{ t(`status.${k}`) }}</button></div></div>
    <div class="grid sec"><RecordCard :level="2" v-for="m in rows" :id="m.id" :key="m.id" kind="mystery" :name="m.name" :media="m.img || 'none'" :line="l(m.desc)" :status="m.cls"><q-icon v-if="user.seenOf('mystery').includes(m.id)" name="done" :title="t('common.read')" /></RecordCard></div><p v-if="!rows.length" class="muted">{{ t('f.none') }}</p></q-page>
</template>
<style scoped>.key { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 18px; margin: 0 0 30px; padding: 18px 0; border-block: 1px solid var(--rule); } .key dt { font-weight: 600; } .key dd { margin: 4px 0 0; font-size: .9rem; color: var(--ink2); } .fs { display: grid; gap: 14px; } .fs .q-input { max-width: 420px; }</style>
