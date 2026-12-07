function flattenObject(obj) {
  const result = {}
  const walk = (value, path) => {
    if (value !== null && typeof value === 'object') {
      for (const key of Object.keys(value)) {
        walk(value[key], path ? `${path}.${key}` : key)
      }
    } else {
      result[path] = value
    }
  }
  walk(obj, '')
  return result
}