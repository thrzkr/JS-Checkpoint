function deepClone(obj, seen = new Map()) {
  if (obj === null || typeof obj !== 'object') return obj
  if (seen.has(obj)) return seen.get(obj)
  const copy = Array.isArray(obj) ? [] : {}
  seen.set(obj, copy)
  for (const key of Object.keys(obj)) {
    copy[key] = deepClone(obj[key], seen)
  }
  return copy
}