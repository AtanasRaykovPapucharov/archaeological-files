import { useI18n } from 'vue-i18n'

const regionCache = {}
/** Resolve {bg,en} records, country codes and years in the active language. */
export function useL () {
  const { locale, t } = useI18n({ useScope: 'global' })
  const l = (v) => (v == null ? '' : typeof v === 'string' ? v : v[locale.value] ?? v.bg ?? '')
  // "bg text|en text" pairs are used for short provenance dates
  const d = (s) => { if (!s || !s.includes('|')) return s ?? ''; const [b, e] = s.split('|'); return locale.value === 'bg' ? b : e }
  const country = (code) => {
    if (!code) return ''
    if (code === 'PS') return locale.value === 'bg' ? 'Западен бряг' : 'West Bank'
    const k = locale.value
    regionCache[k] ??= new Intl.DisplayNames([k], { type: 'region' })
    try { return regionCache[k].of(code) } catch { return code }
  }
  const year = (y) => {
    const a = Math.abs(y)
    const n = a >= 10000 ? new Intl.NumberFormat(locale.value).format(a) : String(a)
    return y < 0 ? t('time.bc', { n }) : t('time.ad', { n })
  }
  const date = (iso) => new Intl.DateTimeFormat(locale.value, { dateStyle: 'medium' }).format(new Date(iso))
  /** ISO dates from records: "1908-07-03" becomes a readable date, anything else passes through. */
  const when = (s) => {
    if (!s) return t('common.unknown')
    const m = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(s)
    if (!m) return d(s)
    return new Intl.DateTimeFormat(locale.value, { year: 'numeric', month: 'long', ...(m[3] && { day: 'numeric' }) }).format(new Date(+m[1], +m[2] - 1, +(m[3] || 1)))
  }
  /** Two statements on one line; dates such as "г. пр.Хр." already end with a full stop. */
  const join = (...parts) => parts.filter(Boolean).map((x) => String(x).replace(/\.$/, '')).join('. ')
  return { l, d, join, country, year, date, when, locale, t }
}
