// Task 1: Store name, age, and student status and print with types
const fullName = "ANTHONIKUMAR M";
let age = 19;
const isStudent = true;

console.log("Name:", fullName, "| Type:", typeof fullName);
console.log("Age:", age, "| Type:", typeof age);
console.log("Student Status:", isStudent, "| Type:", typeof isStudent);

// Task 2: Swap the values of two variables
let firstVal = 15;
let secondVal = 40;
console.log("Before Swap:", { firstVal, secondVal });

[firstVal, secondVal] = [secondVal, firstVal];
console.log("After Swap:", { firstVal, secondVal });

// Task 3: Convert string "99.5" to a number and add 0.5
const priceStr = "99.5";
const updatedPrice = Number(priceStr) + 0.5;
console.log("Converted & Added Result:", updatedPrice);