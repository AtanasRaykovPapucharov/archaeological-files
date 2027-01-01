/** Local calendar day as a stable integer, so "of the day" items change at local midnight. */
export const dayNumber = (now = new Date()) => Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5)
export const dayKey = (now = new Date()) => `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
/** Deterministic pick: same item for everyone on the same day, no immediate repeats. */
export const pickOfDay = (list, salt = 0, day = dayNumber()) => list[(day * 7 + salt * 13) % list.length]
