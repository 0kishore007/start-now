// Day 4, Topic 2: Closures in loops (the 3 3 3 mystery)

// Exercise 4: predict, then run.
for (var a = 1; a <= 3; a++) {
  setTimeout(() => console.log("var:", a), 0); // prediction : 4 4 4
}
for (let b = 1; b <= 3; b++) {
  setTimeout(() => console.log("let:", b), 0); // prediction : 1 2 3
}
console.log("loops done");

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








