function createCurriedFilterAndMap(criteria, mapper) {
  return (obj) => {
    const entries = Object.entries(obj)
    const kept = entries.filter(([key, value]) => criteria(key, value))

    return {
      filteredObject: Object.fromEntries(
        kept.map(([key, value]) => [key, mapper(value)]),
      ),
      keysKept: kept.length,
      keysFilteredOut: entries.length - kept.length,
    }
  }
}