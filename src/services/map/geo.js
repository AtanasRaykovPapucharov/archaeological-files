const R = 6371
export const distance = (a, b) => {
  const r = Math.PI / 180, dl = (b.lat - a.lat) * r, dg = (b.lng - a.lng) * r
  const h = Math.sin(dl / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dg / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}
/** Great-circle arc as GeoJSON coordinates, so a journey bends the way it would on a globe. */
export const arc = (a, b, n = 48) => {
  const r = Math.PI / 180, v = (p) => [Math.cos(p.lat * r) * Math.cos(p.lng * r), Math.cos(p.lat * r) * Math.sin(p.lng * r), Math.sin(p.lat * r)]
  const A = v(a), B = v(b), w = Math.acos(Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2]))
  if (w < 1e-6) return [[a.lng, a.lat], [b.lng, b.lat]]
  const out = []
  for (let i = 0; i <= n; i++) {
    const t = i / n, s = Math.sin((1 - t) * w) / Math.sin(w), q = Math.sin(t * w) / Math.sin(w)
    const [x, y, z] = [0, 1, 2].map((k) => s * A[k] + q * B[k])
    let lng = Math.atan2(y, x) / r
    if (out.length) { const p = out[out.length - 1][0]; while (lng - p > 180) lng -= 360; while (lng - p < -180) lng += 360 }
    out.push([lng, Math.atan2(z, Math.hypot(x, y)) / r])
  }
  return out
}
