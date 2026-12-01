// Reverse the outer array and each inner array, then flatten and join the values.
function nestedArrayReverser(words) {
  // reverse() mutates the input arrays; map reverses each inner array in place.
  return words.flat().reverse().join(" ");
}

// Example: reverses the outer array and each inner array, then joins with spaces.
console.log(nestedArrayReverser([["hello", "world"], ["JavaScript", "is"]])); // is JavaScript world hello
console.log(
  nestedArrayReverser([
    ["hello", "world"],
    ["this", "is"],
    ["a", "test"],
  ]),
);