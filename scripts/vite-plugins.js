/** Build helpers used by quasar.config.js and postcss.config.js. */
import fs from 'node:fs'
import path from 'node:path'

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? walk(path.join(dir, f.name)) : [path.join(dir, f.name)]))

/** Quasar ships thousands of helper classes (20 palettes, spacing, a 24-column grid at five widths).
 *  Keeps a helper only if its name appears in the app or in Quasar's own components; component styles are never touched. */
const HELPER = /^(?:(?:text|bg)-[a-z-]+-\d+|q-[mp][atrblxy]-(?:none|auto|xs|sm|md|lg|xl)|(?:col|offset)(?:-.+)?|(?:q-)?(?:col-)?gutter-.+|q-(?:col-)?gutter-.+|(?:row|column|flex|inline|reverse|items|content|justify|self|order|wrap|no-wrap|reverse-wrap)(?:-.+)?|shadow(?:-up)?-\d+|inset-shadow.*|text-(?:h\d|subtitle\d|body\d|caption|overline|weight-.+)|[lgx]t-(?:xs|sm|md|lg)(?:-hide)?|(?:xs|sm|md|lg|xl)(?:-hide)?|q-animate--.+|(?:rotate|flip|z|cursor|overflow|scroll|hide-scrollbar|no-).*)$/
export function pruneHelpers () {
  let used
  const load = () => {
    const files = [...walk('src'), ...walk('node_modules/quasar/src')].filter((f) => /\.(vue|js)$/.test(f) && !/icon-set|[\\/]lang[\\/]/.test(f))
    return new Set(files.flatMap((f) => fs.readFileSync(f, 'utf8').match(/[a-zA-Z][\w-]*/g) || []))
  }
  const dead = (sel) => { used ??= load(); return (sel.match(/\.[a-zA-Z][\w-]*/g) || []).some((c) => HELPER.test(c.slice(1)) && !used.has(c.slice(1))) }
  return {
    postcssPlugin: 'prune-quasar-helpers',
    OnceExit (root) {
      if (!/quasar[\\/]/.test(root.source?.input?.file || '')) return
      root.walkRules((rule) => { const keep = rule.selectors.filter((s) => !dead(s)); if (!keep.length) rule.remove(); else if (keep.length < rule.selectors.length) rule.selectors = keep })
      root.walkAtRules((at) => { if (at.nodes && !at.nodes.length) at.remove() })
    }
  }
}
pruneHelpers.postcss = true

/** Asks for the two fonts of the first screen straight away, so headings do not jump when they arrive. */
export const preloadFonts = (wanted) => ({
  name: 'preload-fonts',
  transformIndexHtml: {
    order: 'post',
    handler (html, ctx) {
      const files = Object.keys(ctx.bundle || {}).filter((f) => wanted.some((w) => f.includes(w)) && f.endsWith('.woff2'))
      return files.map((f) => ({ tag: 'link', attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: BASE.value + f, crossorigin: '' }, injectTo: 'head' }))
    }
  },
  configResolved (c) { BASE.value = c.base }
})
const BASE = { value: './' }
