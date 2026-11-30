// Task 1: Shape class with Circle and Rectangle subclasses
class Shape {
  constructor(name) {
    this.name = name;
  }
  area() {
    return 0;
  }
}

class Circle extends Shape {
  constructor(radius) {
    super("Circle");
    this.radius = radius;
  }
  area() {
    return +(Math.PI * this.radius ** 2).toFixed(2);
  }
}

class Rectangle extends Shape {
  constructor(width, height) {
    super("Rectangle");
    this.width = width;
    this.height = height;
  }
  area() {
    return this.width * this.height;
  }
}

const c = new Circle(5);
const r = new Rectangle(8, 4);
console.log(`${c.name} Area:`, c.area());
console.log(`${r.name} Area:`, r.area());

// Task 2: Library class that can add, remove, and list books
class Library {
  constructor() {
    this.books = [];
  }
  addBook(title) {
    this.books.push(title);
  }
  removeBook(title) {
    this.books = this.books.filter((b) => b !== title);
  }
  listBooks() {
    return this.books;
  }
}

const collegeLib = new Library();
collegeLib.addBook("Data Structures in JS");
collegeLib.addBook("Modern React");
collegeLib.addBook("Node.js Design Patterns");
collegeLib.removeBook("Modern React");
console.log("Library Books:", collegeLib.listBooks());

// Task 3: Bank account class with a private PIN field
class SecureAccount {
  #pin;
  #balance;

  constructor(owner, pin, initialBalance) {
    this.owner = owner;
    this.#pin = pin;
    this.#balance = initialBalance;
  }

  checkBalance(enteredPin) {
    if (enteredPin !== this.#pin) return "Access Denied: Invalid PIN";
    return `Balance for ${this.owner}: ₹${this.#balance}`;
  }
}

const acc = new SecureAccount("Anthonikumar", 4321, 5000);
console.log(acc.checkBalance(1111));
console.log(acc.checkBalance(4321));