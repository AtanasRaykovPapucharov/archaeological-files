import media from 'src/data/media.json'
/** LOCAL_PHOTOS=true (used for the hosted preview, which may not load outside images) hides views that are not bundled. */
const usable = (list) => { const here = list.filter((m) => m.local); return process.env.LOCAL_PHOTOS && here.length ? here : list }
const BASE = import.meta.env.BASE_URL || './', SMALL = 480
const small = (m) => (m.local ? m.s && `${BASE}media/${m.file.replace('.webp', '-s.webp')}` : m.w > SMALL && `${m.remote.split('?')[0]}?width=${SMALL}`)
/** Adds the address, and a 480 px version so that a card does not download a full-size photograph. */
const open = (m) => { if (process.env.LOCAL_PHOTOS && !m.local) return { ...m }; const src = m.local ? `${BASE}media/${m.file}` : m.remote, s = small(m); return { ...m, src, srcset: s ? `${s} ${SMALL}w, ${src} ${m.w}w` : undefined } }
/** All photographs recorded for a key. `local` is false when the file has not been downloaded yet:
 *  then the image is requested from Wikimedia Commons at run time and the plate falls back to a drawn cover. */
export const photosOf = (key) => usable(media[key] || []).map(open)
/** True when a bundled photograph exists, so front-page picks never open on an empty plate. */
export const hasPhoto = (key) => !!media[key]?.some((m) => m.local)
export const allPhotos = () => Object.entries(media).flatMap(([key, list]) => usable(list).map((m, i) => ({ key, i, ...open(m) })))
