function deepFind(obj, path) {
  if (obj === null || typeof obj !== 'object' || Array.isArray(obj)) {
    throw new Error('Input must be a non-null object')
  }
  if (typeof path !== 'string') throw new Error('Path must be a string')

  return path.split('.').reduce((current, key) => current?.[key], obj)
}