const PREFIX = 'arch-files:'
const memory = new Map(), waiting = new Map()
let timer
/** localStorage that never throws: private windows and embedded frames fall back to memory. */
export const storage = {
  get (key) { if (waiting.has(key)) flush(); try { return JSON.parse(localStorage.getItem(PREFIX + key)) } catch { return memory.get(key) ?? null } },
  set (key, value) { waiting.delete(key); memory.set(key, value); try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); return true } catch { return false } },
  clear () { waiting.clear(); memory.clear(); try { Object.keys(localStorage).filter((k) => k.startsWith(PREFIX)).forEach((k) => localStorage.removeItem(k)) } catch { /* memory only */ } }
}
const flush = () => { clearTimeout(timer); timer = 0; for (const [id, read] of [...waiting]) storage.set(id, read()) }
/** Dragging a card or typing a note changes a store many times a second; one write per quarter second is enough. */
const later = (id, read) => { waiting.set(id, read); timer ||= setTimeout(flush, 250) }
if (typeof window !== 'undefined') { addEventListener('pagehide', flush); document.addEventListener('visibilitychange', () => document.hidden && flush()) }
/** Pinia plugin: a store opts in with `persist: ['key', …]`. */
export function persistPlugin ({ store, options }) {
  if (!options.persist) return
  const saved = storage.get(store.$id)
  if (saved) store.$patch((s) => { for (const k of options.persist) if (k in saved) s[k] = saved[k] })
  store.$subscribe((_, state) => later(store.$id, () => Object.fromEntries(options.persist.map((k) => [k, state[k]]))), { detached: true, flush: 'post' })
}
