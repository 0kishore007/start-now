// Day 2, Topic 2: Callbacks

// Exercise 4: predict, then run.
function runTwice(fn) {
  fn();
  fn();
}

let count = 0;
runTwice(() => count++);
console.log(count); // expected : 2

function apply(value, cb) {
  return cb(value);
}
console.log(apply(10, (n) => n * n)); //expected : 100
console.log(apply("ravi", (s) => s.toUpperCase())); //expected :"RAVI"
console.log(
  apply(5, (n) => {
    n + 1;
  }),
); //expected : undefined - cause inside a curly brace there is no return

// Exercise 5: write a higher-order function.

repeat(3, (i) => console.log("Step " + i));

function repeat(times, callback) {
  for (let i = 1; i <= times; i++) {
    callback(i);
  }
}
//expected o/p :
// step 1
// step 2
// step 3

// Exercise 6: your own mini filter
const v1 = filterNumbers([5, 12, 8, 20, 3], (n) => n > 7); 
const v2 = filterNumbers([5, 12, 8, 20, 3], (n) => n % 2 === 0);

// function filterNumbers(array, callback) {
//     const filteredArray = [];
//     array.forEach(element => {
//         if(callback(element)){
//             filteredArray.push(element)
//         }
//     });
//     return filteredArray
// }

function filterNumbers(array, callback) {
  const filteredArray = [];
  for (let i = 0; i < array.length; i++) {
    if (callback(array[i])) {
      filteredArray.push(array[i]);
    }
  }
  return filteredArray;
}

console.log(v1);    // [12, 8, 20]
console.log(v2);     // [12, 8, 20]

/*
What is a higher-order function? Give two built-in examples.
    A higher-order function is a function that receives or returns a function.

What is the difference between a function declaration and a function expression? Mention hoisting.
    The difference is that function declaration is hoisted unlike function expression and function expression is the function itself is stored in a variable.
Hoisting is the moving of declarations to the top.

Why does onClick={handleDelete(id)} cause a problem in React, and how do you fix it?
    Beacuse it returns the result of the fn as undefined due to fn call on render time. We can fix it by making the fn into arrow fn and make it as a new function so that the fn does not call on render for eg: onClick={() => handleDelete(id)}.

*/

// Assessment Q4

const employees = [
  { name: "Ravi", salary: 30000 },
  { name: "Priya", salary: 55000 },
  { name: "Arun", salary: 42000 },
];
const employeeNameArray = getEmployeeNames(employees, (emp) => emp.salary > 40000);
console.log(employeeNameArray); //expected : ["Priya", "Arun"]
function getEmployeeNames(array, callback) {
  const filteredArray = [];
  array.forEach((element) => {
    if (callback(element)) {
      filteredArray.push(element.name);
    }
  });
  return filteredArray;
}

// Map Numbers

const map = mapNumbers([1, 2, 3], (n) => n * 10);
console.log(map); // [10, 20, 30]
function mapNumbers(numbers, transform) {
    const tranformedArray = [];
    numbers.forEach(number => {
        const value = transform(number);
        tranformedArray.push(value)
    })
    return tranformedArray;
}

// Real-world scenario

{/* <button onClick={deleteEmployee(emp.id)}>Delete</button> */}

// QA reports: "When the page loads, all employees get deleted, and the Delete buttons do nothing." Explain both symptoms and give the fix.

/* Explanation : 
    When page loads, all employees gets deleted beacuse making a fn call on rendertime updates state and every employee is deleted, the delete button do nothing beacuse the fn return undefined as its result.
*/

// ?. it is a optional chaning operator used for safe check. instead of throwing typeerror when the value is null or undefined it simply returns the value as null and undefined


