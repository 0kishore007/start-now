// Day 4, Topic 1: Closures

// Exercise 1: predict, then run.

function makeCounter() {
  let count = 0;
  return () => {
    count = count + 1;
    return count;
  };
}

const c1 = makeCounter();
const c2 = makeCounter();

console.log(c1());  // prediction : 1 backpack current count : 0 ->inner runs -> count + 1 -> (0 + 1) -> backpack -> { count : 1 } 
console.log(c1());  // prediction : 2 backpack current count : 1 ->inner runs -> count + 1 -> (1 + 1) -> backpack -> { count : 2 } 
console.log(c2());  // prediction : 1 backpack current count : 0 ->inner runs -> count + 1 -> (0 + 1) -> backpack -> { count : 1 }
console.log(c1());  // prediction : 3 backpack current count : 2 ->inner runs -> count + 1 -> (2 + 1) -> backpack -> { count : 3 }
console.log(makeCounter()());   // prediction : 1

// Exercise 2: write a function factory.

const sayHello = createGreeting("Hello");
const sayVanakkam = createGreeting("Vanakkam");

function createGreeting(greeting) {
    return (name) =>  greeting + ", " + name;
}

console.log(sayHello("Priya"));      // "Hello, Priya"
console.log(sayVanakkam("Arun"));    // "Vanakkam, Arun"

// Exercise 3: a bank account with private data.

const account = createAccount(1000);
function createAccount(initialBalance) {
    let balance = initialBalance;
    return {
        deposit : (depositAmount) => {
            if(depositAmount <= 0) return "Invalid amount";
            balance = balance + depositAmount;
            return balance;
        },

        withdraw : (withdrawAmount) => {
            if(withdrawAmount <= 0) return "Invalid amount";
            if(balance >= withdrawAmount) {
                balance = balance - withdrawAmount;
                return balance;
            } else {
                return "Insufficient Balance";
            }
            
        },

        getBalance : () => {
            return balance;
        }
    }
}
console.log(account.deposit("500"));   // returns "1000500"
console.log(account.deposit(500));     // returns 1500
console.log(account.withdraw(200));    // returns 1300
console.log(account.withdraw(-500));   // returns Invalid Amount
console.log(account.withdraw(5000));   // returns "Insufficient Balance"
console.log(account.getBalance());     // returns 1300
console.log(account.balance);          // undefined (balance must be private!)

// what does account.deposit("500") return? - It returns "1000500" cause if the initial balance is 1000 means the deposit try add 1000 + "500" here the plus operator assumes the 1000 as string and concat so it becomes "1000500".












