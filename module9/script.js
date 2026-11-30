// Task 1: Find the second largest number in an array
function getSecondLargest(numbers) {
  const uniqueSorted = [...new Set(numbers)].sort((a, b) => b - a);
  return uniqueSorted[1] ?? null;
}
console.log("Second Largest:", getSecondLargest([45, 92, 18, 92, 67, 34]));

// Task 2: Remove duplicate values from an array
const rawTags = ["html", "css", "js", "html", "react", "js", "node"];
const uniqueTags = [...new Set(rawTags)];
console.log("Unique Tags:", uniqueTags);

// Task 3: Print names of students scoring above 60
const examResults = [
  { name: "Anthoni", score: 88 },
  { name: "Karthik", score: 54 },
  { name: "Divya", score: 91 },
  { name: "Suresh", score: 60 },
  { name: "Meera", score: 76 }
];

const passedNames = examResults
  .filter((student) => student.score > 60)
  .map((student) => student.name);

console.log("Students scoring above 60:", passedNames);