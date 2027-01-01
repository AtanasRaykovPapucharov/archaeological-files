import { createI18n } from 'vue-i18n'
import bg from 'src/i18n/bg'
import en from 'src/i18n/en'
import { storage } from 'src/services/storage'

export const i18n = createI18n({ legacy: false, globalInjection: true, locale: storage.get('app')?.locale || 'bg', fallbackLocale: 'bg', messages: { bg, en } })
export default ({ app }) => { app.use(i18n) }
