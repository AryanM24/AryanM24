// Stable fake commit hash per ship id (FNV-1a), so the ship log looks like a git log.
export function shortHash(s: string) {
  let h = 0x811c9dc5
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 0x01000193) >>> 0
  return h.toString(16).padStart(8, "0").slice(0, 7)
}
