// Day 4, Topic 2: Closures in loops (the 3 3 3 mystery)

// Exercise 4: predict, then run.
// for (var a = 1; a <= 3; a++) {
//   setTimeout(() => console.log("var:", a), 0); // prediction : 4 4 4
// }
// for (let b = 1; b <= 3; b++) {
//   setTimeout(() => console.log("let:", b), 0); // prediction : 1 2 3
// }
// console.log("loops done");

// Why is it there, even with a 0 ms delay? - I don't know why console.log("loops done") run first eventhough it is called last.

// Exercise 5: fix it without let. Keep var, and use the function-factory pattern to make this print 0 1 2. 
// Write the factory yourself, and don't copy makeLogger. Give it a meaningful name.
// Original Version : logs -> 3 3 3

// for (var i = 0; i < 3; i++) {
//   setTimeout(() => console.log(i), 100);
// }

// My Fix

for(var i = 0; i < 3; i++) {
    setTimeout(createLogger(i), 100);
}

function createLogger(value) {
    return () => console.log(value);
}

//  I also notice one thing in the log sequence
// loops run
// then
// exercise 5 -> 0 1 2
// then
// exercise 4 -> 1st for loop -> 4 4 4
// then
// exercise 4 -> 2nd for loop -> 1 2 3


// Exercise 6: interview answer (in a comment).

// "Why does a var loop with setTimeout print the same number 3 times?" 
/*
The var creates one i variable which is shared by the closure, and each callback holds the reference of the variable and not the copy of the varibale value,
the callback runs after the timeout period so at the moment the value of i will be 4 else based on the loop condition we set.
*/

// Fix by let -> by declaring the variable using let will create a new variable for each iteration so each callback closes over it's own variable.

// Interview questions
// What is a closure? Explain it using the counter example and a memory diagram.
// A closure is function together with the variables from where it was created. The function can access that variable even after the outer loop is finished running.
// Eg :
// function outer() {
//   let count = 0;
//   return function inner() {
//     count++;
//     return count;
//   }
// }

// const counter = outer();
// console.log(counter());
// console.log(counter());

// Here what is happening is at first
// step 1 -> const counter = outer(); runs -> outer() runs -> create count as 0 -> outer() returns inner function entirely -> then outer() finishes
// counter -- inner funtion -- closure -- the backpack now have { count : 0 }
// step 2 -> first counter() runs -> inner run -> count++ -> the closure backpack becomes { count : 1 } -> returns 1
// step 3 -> second counter() runs -> inner run -> count ++ -> the closure backpack becomes { count : 2 } -> returns 2

// How can closures be used to create private variables? Why is that useful? - By accessing the varible from the outer function even after it has finished running the closure holds the variable completely safe from outer function or code modifying that variable.
// So that variable can be safe and cannot be modified by external entities.

// What does this print, and why?
function make() {
  let x = 10;
  return { get: () => x, set: (v) => { x = v; } };
}
const a = make();
const b = make();
a.set(50);
console.log(a.get(), b.get());

// The above function prints 50, 10
// Reason - The first make() assign the x as 10 which is stored in the a variable
// The second make() assign the x as 10 which is stored in the b variable
// a.set(50) modify the x into 50 so a's x becomes 50.
// so now a has the x value 50 and b has it x value 10
// now if we call the a.get() which return the x value as 50
// if we call the b.get() which return the x value as 10.

// 4. Coding exercises








