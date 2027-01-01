/** Localised string. Every piece of content carries both languages side by side,
 *  so a translator can never miss half of a record. Resolved by `useLocalized()`. */
export const L = (bg, en) => ({ bg, en })

/** Coordinates are [lng, lat]. Precision tells the UI how much to trust them. */
export const at = (lng, lat, precision = 'exact') => ({ lng, lat, precision })

/** Index an array by id and fail loudly on duplicates. */
export const byId = (rows) => {
  const map = {}
  for (const r of rows) {
    if (map[r.id]) throw new Error(`Duplicate id: ${r.id}`)
    map[r.id] = r
  }
  return map
}

const wiki = (slug) => `https://en.wikipedia.org/wiki/${slug}`
const unesco = (n) => `https://whc.unesco.org/en/list/${n}/`
export const src = {
  wiki: (title, slug) => ({ title: `${title} (Wikipedia)`, url: wiki(slug), kind: 'overview' }),
  unesco: (title, n) => ({ title: `${title} (UNESCO World Heritage Centre)`, url: unesco(n), kind: 'primary' }),
  web: (title, url) => ({ title, url, kind: 'primary' }),
  book: (title) => ({ title, url: null, kind: 'print' })
}
