"use strict";

// Custom ValidationError class
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

// Task 1: Safe divide function throwing an error for division by zero
function safeDivide(a, b) {
  if (b === 0) {
    throw new Error("Division by zero is not allowed");
  }
  return a / b;
}

try {
  console.log("20 / 4 =", safeDivide(20, 4));
  console.log("10 / 0 =", safeDivide(10, 0));
} catch (err) {
  console.log(`${err.name}: ${err.message}`);
}

// Task 2: Validate an email string and throw ValidationError if no @ symbol
function validateEmail(email) {
  if (typeof email !== "string" || !email.includes("@")) {
    throw new ValidationError(`Invalid email address: "${email}"`);
  }
  return `Valid email: ${email}`;
}

try {
  console.log(validateEmail("anthonikumar@example.com"));
  console.log(validateEmail("anthonikumar.example.com"));
} catch (err) {
  console.log(`${err.name}: ${err.message}`);
}

// Task 3: Loop trace with debugging log
let sum = 0;
for (let step = 1; step <= 4; step++) {
  sum += step * 2;
  // debugger; // Uncomment in browser DevTools to pause on each step
  console.log(`Trace -> step: ${step}, running sum: ${sum}`);
}