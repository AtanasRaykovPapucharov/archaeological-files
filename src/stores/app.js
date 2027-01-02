import { defineStore } from 'pinia'
import { Dark, Lang } from 'quasar'
import qBg from 'quasar/lang/bg'
import qEn from 'quasar/lang/en-US'
import { i18n, loadLocale } from 'src/boot/i18n'

/** Global application settings. */
export const useAppStore = defineStore('app', {
  state: () => ({ locale: 'bg', theme: 'dark', searchOpen: false }),
  actions: {
    async setLocale (v) { await loadLocale(v); this.locale = v; this.apply() },
    toggleTheme () { this.theme = this.theme === 'dark' ? 'light' : 'dark'; this.apply() },
    apply () {
      i18n.global.locale.value = this.locale
      Lang.set(this.locale === 'bg' ? qBg : qEn)
      document.documentElement.lang = this.locale
      Dark.set(this.theme === 'dark')
      document.documentElement.dataset.theme = this.theme // the page scrollbar belongs to <html>, outside Quasar's body class
      document.querySelector('meta[name=theme-color]')?.setAttribute('content', this.theme === 'dark' ? '#0d1626' : '#e8dec7')
    }
  },
  persist: ['locale', 'theme']
})
