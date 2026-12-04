async function examGrader(timeout, exercises) {
  let total = 0
  const start = Date.now()
  for (const exercise of exercises) {
    const result = await exercise()
    if (Date.now() - start >= timeout) break
    total += result.note
  }
  return total
}