import { add, subtract, multiply, divide } from "./calculator.js";

// Task 1: Merge two arrays and remove duplicates using Set
const batchA = ["HTML", "CSS", "JavaScript"];
const batchB = ["JavaScript", "React", "Node.js"];
const mergedSkills = [...new Set([...batchA, ...batchB])];
console.log("Merged Unique Skills:", mergedSkills);

// Task 2: Store student roll numbers and names in a Map
const studentMap = new Map();
studentMap.set(101, "ANTHONIKUMAR M");
studentMap.set(102, "Mathivanan M A");
studentMap.set(103, "Rohan K");

studentMap.forEach((name, rollNo) => {
  console.log(`Roll No ${rollNo}: ${name}`);
});

// Using imported calculator module
console.log("Add (15 + 25):", add(15, 25));
console.log("Subtract (40 - 12):", subtract(40, 12));
console.log("Multiply (6 * 7):", multiply(6, 7));
console.log("Divide (81 / 9):", divide(81, 9));