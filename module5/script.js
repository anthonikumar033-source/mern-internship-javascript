// Task 1: Print multiplication table of 7
console.log("Multiplication Table of 7:");
for (let i = 1; i <= 10; i++) {
  console.log(`7 x ${i} = ${7 * i}`);
}

// Task 2: Find the sum of numbers from 1 to 100
let totalSum = 0;
for (let n = 1; n <= 100; n++) {
  totalSum += n;
}
console.log("Sum from 1 to 100:", totalSum);

// Task 3: Print a centred pyramid pattern of 5 rows
console.log("Centred Pyramid (5 rows):");
const totalRows = 5;
for (let row = 1; row <= totalRows; row++) {
  const spaces = " ".repeat(totalRows - row);
  const stars = "*".repeat(2 * row - 1);
  console.log(spaces + stars);
}