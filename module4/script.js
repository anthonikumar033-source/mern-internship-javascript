// Task 1: Find the largest of three numbers
const x = 42, y = 89, z = 67;
let largest;
if (x >= y && x >= z) {
  largest = x;
} else if (y >= x && y >= z) {
  largest = y;
} else {
  largest = z;
}
console.log(`Largest among ${x}, ${y}, ${z} is:`, largest);

// Task 2: Check whether a year is a leap year
const year = 2028;
const isLeapYear = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
console.log(`${year} is a leap year:`, isLeapYear);

// Task 3: Simple calculator using switch
function calculate(num1, num2, operator) {
  switch (operator) {
    case "+":
      return num1 + num2;
    case "-":
      return num1 - num2;
    case "*":
      return num1 * num2;
    case "/":
      return num2 !== 0 ? num1 / num2 : "Cannot divide by zero";
    default:
      return "Invalid operator";
  }
}
console.log("Calculator (24 * 3):", calculate(24, 3, "*"));
console.log("Calculator (50 / 5):", calculate(50, 5, "/"));