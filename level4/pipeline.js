function pipeline(initialValue, functions) {
  const steps = []
  const finalValue = functions.reduce((input, fn, index) => {
    const output = fn(input)
    steps.push({ index, input, output })
    return output
  }, initialValue)
  return { finalValue, steps }
}

// Example: add 1, then multiply by 3.
console.log(JSON.stringify(pipeline(2, [(x) => x + 1, (x) => x * 3])));
// {"finalValue":9,"steps":[{"index":0,"input":2,"output":3},{"index":1,"input":3,"output":9}]}
