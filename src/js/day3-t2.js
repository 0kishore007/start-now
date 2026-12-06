// Day 3, Topic 2: How hoisting really works.

// Exercise 4: predict the output or error for each line. 
console.log(p); // expected : undefined
console.log(sayHello());    // expected : "Hello undefined"
// console.log(typeof q);
var p = "P";
let q = "Q";
function sayHello() {
  return "Hello " + p;
}
console.log(sayHello());    // expected : "Hello P"

// My Prediction
// Phase 1 Memory 
// p = undefined
// q = uninitialized TDZ
// sayHello = function sayHello() {...}

// console.log(typeof q);  -> this line causes reference error : Cannot access 'q' before initialization

// Exercise 5: name the error type.

// A
// run();
var run = () => "running";
// A gets TypeError - cause run is undefined but calling undefined() like fn call will throw typeerror.
// B
// stop();
const stop = () => "stopped";
// B gets Reference Error - cause we cannot access a const function expression before initialization. it is in temporal dead zone.
// C
// console.log(salary);
// C gets Reference error - there is no such variable. there is no variable declared in the name salary.

// Exercise 6: interview question
// "What is hoisting?" 
/*
In javascript hoisting means accessing a variable before its declaration line written on. the javascript engine creates an execution contexts it does that in two phases named creation / memory phase and execution phase.
Creation / Memory Phase : The engine scans the code and reserves memory for declarations.
Execution Phase : It runs the code line by line and assign values. 
The reserved memory value varies for let, const and var.
For var - the variable is intialized as undefined in the memory.
For let and const - the variable is uninitialized(TDZ) in the memory.
For fn decalaration - the entire fn is stored in the memory.
If we try to access a variable which is declared using let and const before initialization, it will throw reference error : cannot access "variable" before initialization.
Memory is reserved in the creation phase because the engine must know every variable and function declarations.so that it can build scope chain.
*/

// 3. Interview questions
// What is the difference between function scope and block scope? Give an example where var and let behave differently.

// the difference is how the variable declaration behave between two scopes. for example let and const respects both function and block scope while the var does not respect block scope and leaks out of the block scope (if and for) but not out of its own function.
// Example : 

// function test() {
//     for(let i = 0; i < 1; i++) {
//         var a = "code";
//         let b = "mode";
//     }
//     console.log(a); // prediction : "code" - cause var leaks out of the for block.
//     console.log(b);// Reference error : b is not defined. - cause b respects both function and block scope and it does not leak.
// }
// test();

// What is lexical scope? Is it decided when the code is written or when it's called?

// In javascript, when we use a variable, the search first happens at the current scope then the parent scope then the next parent until it becomes global. this is called scope chain or lexical scope.It is decided by where the code is written and not from where it is called.

// Why does for (var i = 0; i < 3; i++) setTimeout(() => console.log(i)) print 3 3 3? (Give your best attempt. We'll confirm it on Day 4.)
// i don't know proper explanation
// 4. Coding exercises

let level = "global";
function first() {
  console.log(level); // Prediction : "global" js first search th varible in the current scope and find nothing then move to the next scope where level is "global". 
}
function second() {
  let level = "second"; // this will not log first because it will search from the scope where the first() fn is written not from where it is called. so it fisrt search from the there then next move to the parent then the next parent until it finds the variable.
  first();
}
second();

// This code prints undefined instead of "Admin". Find the cause and fix it without using var:

// cause : in the memory table for getRole() role is undefined so it prints undefined instead of "Admin".

function getRole() {
    const role = "Admin";
    console.log(role);
}
getRole();
// When console.log(role) runs, which role does the scope chain find first? it first find the role with value user it shadows the global role variable.
// What value does it have at that moment, and why? (Hint: hoisting.) It have the value undefined at that moment because the variable is hoisted and in the memory it is initialized as undefined due to var usage.
//  Experiment: change the inner var role = "User" to let role = "User" and run it. What happens now, and why?  Now it will throw reference error : cannot access role before intialization. because in the memory the user role is uninitialized(TDZ).

// 5. Real-world scenario

// for (var i = 0; i < buttons.length; i++) {
//   buttons[i].addEventListener("click", function () {
//     console.log("Clicked button " + i);
//   });
// }
// There are 3 buttons, and every button logs "Clicked button 3". Explain why, using the words function scope and one shared variable, and give the smallest possible fix.

// Explaination : The function only executes when the button is clicked. and the i one - shared  variable is declared using var - it does not create new i for each iteration so at the end the value of i passed to the function is always 3.

// Fix : instead declare i using let which creates new i for every iteration
// for (let i = 0; i < buttons.length; i++) {
//   buttons[i].addEventListener("click", function () {
//     console.log("Clicked button " + i);
//   });
// }


