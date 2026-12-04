// Day 3, Topic 1: Scope

// Exercise 1: predict, then run.

const x = "global";

function outer() {
  const y = "outer";

  function inner() {
    const x = "inner";
    console.log(x); // My prediction : "inner"
    console.log(y); // My prediction : "outer" - it search the y variable in the current scope and if y is not in the current scope it move to the parent scope (outer fn  scope) and search for y and it finds y then log it's value.
  }

  inner();
  console.log(x);   // My prediction : "global" - it search the x variable in the current scope which is the outer fn scope and did not find the x variable then move to its parent scope which is a global scope and then log it's value
}

outer();
console.log(typeof y); // My prediction : undefined - cause it search for y value in the current scope the current is already a global scope so it cannot go inward and returns undefined.


// Exercise 2: predict, then run.

// function check() {
//   if (true) {
//     var a = "A";
//     let b = "B";
//     const c = "C";
//   }
//   console.log(a);   // My prediction : "A".
// //var respects the fn scope, but it leaks out of the block boundaries like for and if into surrounding fn but not out of the funtion.
// //var respects the fn scope, but it leaks out of the block boundaries like for and if into surrounding fn but not out of the function.
// //var respects the fn scope, but it leaks out of the block boundaries like for and if into surrounding fn but not out of the function.  
//   console.log(typeof b);    // My prediction : undefined - cause let respects the block scope and function scope so we cannot reach b.
//   console.log(typeof c);    // My prediction : undefined - cause const respects the block scope and function scope so we cannot reach c.
// }
// check();

// Exercise 3: find and explain the bug (no running first).

// let total = 0;

// function addSalaries(employees) {
//   let total = 0;
//   employees.forEach((emp) => {
//     total = total + emp.salary;
//   });
// }

// addSalaries([{ salary: 30000 }, { salary: 50000 }]);
// console.log(total);  // expected 80000

// Explanation : 
// 1.Here the total cannot access the inner scope so it searches it's current scope which is already a global scope and it logs the total as 0, the addSalaries fn scope's total completely shadows the global's total variable.
// 2. Below is the fix : I make the addSalaries to return only the result and then i store that result in a totalSalary variable then log it.
const totalSalary = addSalaries([{ salary: 30000 }, { salary: 50000 }]);

function addSalaries(employees) {
  let total = 0;
  employees.forEach((emp) => {
    total = total + emp.salary;
  });
  return total;
}


console.log(totalSalary);  // expected 80000