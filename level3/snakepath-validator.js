function isSnakePath(grid) {
  const g = grid.map((row) => [...row])
  const startY = g.findIndex((row) => row.includes(1))
  if (startY < 0) return false
  const erase = (x, y) => {
    if (g[y]?.[x] !== 1) return
    g[y][x] = 0
    erase(x + 1, y), erase(x - 1, y), erase(x, y + 1), erase(x, y - 1)
  }
  erase(g[startY].indexOf(1), startY)
  return !g.flat().includes(1)
}

// Examples: connected cells, diagonal-only cells, no cells, and a connected block.
console.log(isSnakePath([[1, 1, 0], [0, 1, 1]])); // true
console.log(isSnakePath([[1, 0], [0, 1]])); // false
console.log(isSnakePath([[0]])); // false
console.log(isSnakePath([[1, 1, 1], [1, 1, 1]])); // true
