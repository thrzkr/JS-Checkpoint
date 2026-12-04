function deepFreeze(obj) {
  if (obj === null || typeof obj !== 'object') {
    throw new Error('Input must be a non-null object')
  }
  Object.freeze(obj)
  for (const value of Object.values(obj)) {
    if (value !== null && typeof value === 'object' && !Object.isFrozen(value)) {
      deepFreeze(value)
    }
  }
  return obj
}