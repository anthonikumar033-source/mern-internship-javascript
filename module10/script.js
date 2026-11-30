// Task 1: Create a book object with a method that returns a summary
const book = {
  title: "You Don't Know JS",
  author: "Kyle Simpson",
  pages: 278,
  getSummary() {
    return `"${this.title}" by ${this.author} (${this.pages} pages)`;
  }
};
console.log("Book Summary:", book.getSummary());

// Task 2: Count how often each character appears in a word using an object
function charFrequency(word) {
  const counts = {};
  for (const ch of word.toLowerCase()) {
    counts[ch] = (counts[ch] || 0) + 1;
  }
  return counts;
}
console.log("Character Frequency ('javascript'):", charFrequency("javascript"));

// Task 3: Group an array of employees by department
const employees = [
  { name: "Anthoni", dept: "Engineering" },
  { name: "Priya", dept: "Design" },
  { name: "Vikram", dept: "Engineering" },
  { name: "Sneha", dept: "HR" },
  { name: "Arjun", dept: "Design" }
];

const groupedByDept = employees.reduce((acc, emp) => {
  if (!acc[emp.dept]) acc[emp.dept] = [];
  acc[emp.dept].push(emp.name);
  return acc;
}, {});

console.log("Grouped Employees:", groupedByDept);