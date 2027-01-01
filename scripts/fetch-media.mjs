/** Downloads every photograph that is listed in src/data/media.json but not yet bundled, then marks it local.
 *  Wikimedia asks for one connection, a short pause and a User-Agent with contact details: put yours in CONTACT.
 *  Run: CONTACT="you@example.org" npm run media */
import fs from 'node:fs'
const file = new URL('../src/data/media.json', import.meta.url), dir = new URL('../public/media/', import.meta.url)
const contact = process.env.CONTACT
if (!contact) { console.error('Set CONTACT to your e-mail or site, as the Wikimedia User-Agent policy requires.'); process.exit(1) }
const media = JSON.parse(fs.readFileSync(file)), wait = (s) => new Promise((r) => setTimeout(r, s * 1000)), ext = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' }
let got = 0, left = 0
for (const m of Object.values(media).flat()) {
  if (m.local) continue
  const r = await fetch(m.remote, { headers: { 'User-Agent': `ArchaeologicalFiles/1.0 (${contact})` } })
  if (r.status === 429) { left++; const s = Math.min(+r.headers.get('retry-after') || 30, 60); console.log(`busy, waiting ${s}s`); await wait(s); continue }
  const e = ext[r.headers.get('content-type')?.split(';')[0]]
  if (!r.ok || !e) { left++; console.warn('skipped', m.title, r.status); continue }
  m.file = m.file.replace(/\.\w+$/, `.${e}`); fs.writeFileSync(new URL(m.file, dir), Buffer.from(await r.arrayBuffer())); m.local = true; got++; console.log('saved', m.file)
  fs.writeFileSync(file, JSON.stringify(media, null, 1)); await wait(1)
}
console.log(`Done: ${got} downloaded, ${left} left. Run again for the rest.`)
