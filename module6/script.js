// Task 1: Function returning true if a number is prime
function isPrimeNumber(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}
console.log("Is 29 prime?:", isPrimeNumber(29));
console.log("Is 21 prime?:", isPrimeNumber(21));

// Task 2: Arrow function returning the largest of any number of arguments
const findLargestArg = (...nums) => Math.max(...nums);
console.log("Largest argument:", findLargestArg(18, 94, 53, 102, 41));

// Task 3: Print the nth Fibonacci number using recursion
function getFibonacci(n) {
  if (n <= 1) return n;
  return getFibonacci(n - 1) + getFibonacci(n - 2);
}
console.log("8th Fibonacci number:", getFibonacci(8));