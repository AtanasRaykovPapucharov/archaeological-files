import { createI18n } from 'vue-i18n'
import bg from 'src/i18n/bg'
import { storage } from 'src/services/storage'

const start = storage.get('app')?.locale === 'en' ? 'en' : 'bg'
export const i18n = createI18n({ legacy: false, globalInjection: false, locale: start, fallbackLocale: 'bg', messages: { bg } })
/** Bulgarian ships with the app; English is fetched the first time it is needed. */
export const loadLocale = async (v) => { if (!i18n.global.availableLocales.includes(v)) i18n.global.setLocaleMessage(v, (await import('src/i18n/en')).default) }
export default async ({ app }) => { await loadLocale(start); app.use(i18n) }
