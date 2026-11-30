// Return the Fibonacci number at position n, with positions 0 and 1 as base cases.
function fibonacci(n) {
	let a = 1
	let b = 0
	for (let i = 0; i <= n; i++) {
		[a, b] = [b, a+b]
	}
	return a
}

// Example calculations.
console.log(fibonacci(6));
console.log(fibonacci(10));