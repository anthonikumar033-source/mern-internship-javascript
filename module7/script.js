// Task 1: Create a bankAccount() closure with deposit, withdraw, and balance methods
function bankAccount(initialBalance = 0) {
  let currentBalance = initialBalance;
  return {
    deposit(amount) {
      if (amount > 0) currentBalance += amount;
      return currentBalance;
    },
    withdraw(amount) {
      if (amount > 0 && amount <= currentBalance) {
        currentBalance -= amount;
        return currentBalance;
      }
      return "Insufficient funds or invalid amount";
    },
    balance() {
      return currentBalance;
    }
  };
}

const anthoniAccount = bankAccount(1000);
anthoniAccount.deposit(500);
anthoniAccount.withdraw(300);
console.log("Account Balance:", anthoniAccount.balance());

// Task 2: Function that can be called only once
function runOnce(fn) {
  let executed = false;
  return function (...args) {
    if (!executed) {
      executed = true;
      return fn(...args);
    }
    return "Already executed once";
  };
}

const initApp = runOnce(() => "Application initialized!");
console.log(initApp());
console.log(initApp());

// Task 3: Compare setTimeout loop with var vs let
for (var i = 1; i <= 3; i++) {
  setTimeout(() => console.log("var loop i:", i), 50);
}

for (let j = 1; j <= 3; j++) {
  setTimeout(() => console.log("let loop j:", j), 100);
}