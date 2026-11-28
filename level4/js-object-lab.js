function mergeAndTransform(objects, transforms) {
  const [first = {}, ...rest] = objects
  const merged = Object.assign({}, first, ...rest)

  const keysAdded = Object.keys(merged).length - Object.keys(first).length
  const keysOverwritten = rest.flatMap(Object.keys).length - keysAdded

  return {
    finalObject: transforms.reduce((current, fn) => fn(current), merged),
    transformationsCount: transforms.length,
    keysAdded,
    keysOverwritten,
  }
}