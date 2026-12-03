// Day 2, Topic 1: Functions are values

// Exercise 1: predict, then run.
function sayHi() {
    return "Hi";
} 
const double = (n) => { n * 2 };
const triple = (n) => n * 3;

console.log(typeof sayHi);  // prediction : "function" cause we are passing the entire function itself.
console.log(sayHi); // prediction : it prints the entire function (f sayHi(){...}).
console.log(sayHi()); // prediction : "Hi" cause it gives the result of the fn call.
console.log(double(5)); // prediction : undefined - cause the fn does not return anything
console.log(triple(5)); // prediction : 15 (implicit return - one expression no braces, if braces present we should return the value by using return keyword)
console.log(typeof sayHi()); // prediction : "string" cause the result of sayHi() fn call is "Hi" so the typeof "Hi" is "string"

// Exercise 2: rewrite it.

/*
a) fn expression - store a fn in a variable
const getAnnualSalary = function (monthly) {
  return monthly * 12;
}

b)arrow-fn in one line - a shorter version for fn call introduced in ES6
const getAnnualSalary = (monthly) => monthly * 12;
*/

// Exercise 3: think, don't code
/*
onClick={save} - here in function we are giving a entire fn not the result of a fn so whenever the click happens the fn run and gives the result
onClick={save()} - here in function call we are directly run the function and gives the result on the render itself
*/