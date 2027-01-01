const PREFIX = 'arch-files:'
const memory = new Map()
/** localStorage that never throws: private windows and embedded frames fall back to memory. */
export const storage = {
  get (key) { try { return JSON.parse(localStorage.getItem(PREFIX + key)) } catch { return memory.get(key) ?? null } },
  set (key, value) { memory.set(key, value); try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); return true } catch { return false } },
  clear () { memory.clear(); try { Object.keys(localStorage).filter((k) => k.startsWith(PREFIX)).forEach((k) => localStorage.removeItem(k)) } catch { /* memory only */ } }
}
/** Pinia plugin: a store opts in with `persist: ['key', …]`. */
export function persistPlugin ({ store, options }) {
  if (!options.persist) return
  const saved = storage.get(store.$id)
  if (saved) store.$patch((s) => { for (const k of options.persist) if (k in saved) s[k] = saved[k] })
  store.$subscribe((_, state) => storage.set(store.$id, Object.fromEntries(options.persist.map((k) => [k, state[k]]))), { detached: true, flush: 'post' })
}
