import { defineStore } from 'pinia'
import { Dark, Lang } from 'quasar'
import qBg from 'quasar/lang/bg'
import qEn from 'quasar/lang/en-US'
import { i18n } from 'src/boot/i18n'

/** Global application settings. */
export const useAppStore = defineStore('app', {
  state: () => ({ locale: 'bg', theme: 'dark', searchOpen: false }),
  actions: {
    setLocale (v) { this.locale = v; this.apply() },
    toggleTheme () { this.theme = this.theme === 'dark' ? 'light' : 'dark'; this.apply() },
    apply () {
      i18n.global.locale.value = this.locale
      Lang.set(this.locale === 'bg' ? qBg : qEn)
      document.documentElement.lang = this.locale
      document.title = i18n.global.t('app.title')
      Dark.set(this.theme === 'dark')
    }
  },
  persist: ['locale', 'theme']
})
