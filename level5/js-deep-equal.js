function deepEqual(a, b, parents = []) {
  if (a === b) return true
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false
  // same pair seen higher up: it's a cycle
  if (parents.some(([x, y]) => x === a && y === b)) return false
  if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) return false
  if (a instanceof Date) return a.getTime() === b.getTime()
  if (a instanceof Set) return a.size === b.size && [...a].every((v) => b.has(v))

  const next = [...parents, [a, b]]

  if (a instanceof Map) {
    return a.size === b.size && [...a].every(([k, v]) => b.has(k) && deepEqual(v, b.get(k), next))
  }

  const keys1 = Object.keys(a)
  const keys2 = Object.keys(b)
  return keys1.length === keys2.length && keys1.every((k) => keys2.includes(k) && deepEqual(a[k], b[k], next))
}