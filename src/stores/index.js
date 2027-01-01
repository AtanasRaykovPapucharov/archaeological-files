import { defineStore } from '#q-app/wrappers'
import { createPinia } from 'pinia'
import { persistPlugin } from 'src/services/storage'
export default defineStore(() => { const pinia = createPinia(); pinia.use(persistPlugin); return pinia })
