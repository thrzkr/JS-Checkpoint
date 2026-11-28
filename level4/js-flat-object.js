function flattenAndMap(obj, mapper) {
  const flattened = {}

  function walk(value, name) {
    if (Array.isArray(value)) {
      flattened[name] = value.map((item) => mapper(item))
    } else if (typeof value === "object" && value !== null) {
      for (const key in value) {
        walk(value[key], name ? name + "." + key : key)
      }
    } else {
      flattened[name] = mapper(value)
    }
  }

  walk(obj, "")
  const count = Object.keys(flattened).length

  return { flattened, originalKeysCount: count, transformedKeysCount: count }
}