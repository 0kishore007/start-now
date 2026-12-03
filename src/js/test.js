// console.log(typeof "42");
// // "string"
// console.log(typeof 42);
// // "number"
// console.log(typeof undefined);
// // "undefined"
// console.log(typeof typeof 42);
// // "number"
// console.log(Array.isArray([]));
// // true
// console.log(Array.isArray({}));
// // false

// function getType(value) {
//   if (value === null) {
//     return "null";
//   }
//   if(Array.isArray(value)){
//     return "array"
//   }
//   return typeof value;
// }

// console.log(getType(null)); // "null"
// console.log(getType(undefined)); // "undefined"
// console.log(getType(typeof undefined)) // "string"
// console.log(getType([1, 2])); // "array"
// console.log(getType({})); // "object"
// console.log(getType("hi")); // "string"
// console.log(getType(5)); // "number"
// console.log(getType(() => {})); // "function"

//  typeof typeof undefined it returns "string" - because typeof undefined returns "undefined" which is a string so typeof "undefined" becomes string 

// Exercise 3
// console.log("3" + 4 + 5);
// console.log(3 + 4 + "5");
// console.log("10" - "4");
// console.log("10" / "abc");
// console.log(true + 1);
// console.log(5 == "5");
// console.log(5 === "5");
// console.log(null === undefined);

// Exercise 3 my answers before running them
// "345" // when check from left to right "3" + 4 becomes "34" then "345"
// "75" // when check from left to right 3 + 4 becomes 7 then 7 + "7" concats as a string and becomes "75"
// 6
// NaN // js think them as 10 / abc so it is not a number
// 2 // converts the boolean true into 1 - integer
// true // loose check - converts the string "5" into number 5 then checks
// false // strict check - js checks both datatypes and value "5" is string and 5 is integer so condition become false
// false // beacuse strict typing - so undefined cannot become null so mismatch happens

// Exercise 4: fix the bug
// function addBonus(salary, bonus) {
//   return Number(salary) + bonus;
// }

// console.log(addBonus("20000", 5000)); // expected: 25000

// 1. without fix it returns "200005000" because for plus operator if anyone side is string means it concats the other one and treat them as a string too.
// 2. so we can fix it by converting the salary into a number explicitly eventhough the salary is a string. we can also do this for bonus too.

// Is numeric coding exercise
// function isNumeric(value) {
//   if(Number.isNaN(value)){
//     return false
//   }
//   if(typeof value === "number") {
//     return true
//   }
//   return false
// }

// console.log(isNumeric(5)) // expected : true
// console.log(isNumeric("5")) // expected : false
// console.log(isNumeric(NaN)) // expected : false

// function sumSalaries(a, b, c) {
//   let numberA = Number(a)
//   let numberB = Number(b) 
//   let numberC = Number(c)
//   const total =   numberA + numberB + numberC
//   return total
// }

// console.log(sumSalaries(5, "5", "10")) // expected : 20

/* What is the difference between null and undefined? When would you use each one?
null and undefined are primitive datatypes in js where null is used when we want to intentionally set a value empty and undefined is happen when the variable is declared but still not value is assigned to that varibale
Why does typeof null return "object"? How do you correctly check for null?
because in js null is treated as an object. 
if(value === null){
return "null" 
}
What is type coercion? Give one example where it causes a bug and explain how to prevent it. 
type coercion means javascript automatically converts value from one type to another based on the math operations. eg : "5" + 2 will give 52 to prevent this we have to convert the type explicitly then perform the operation i.e Number("5") + 2 the Number converts the string into a number so the result will become 5 + 2 = 7
*/
// Exercise 1: predict, then run.
function sayHi() {
  return "Hi";
} 
const double = (n) => { n * 2 };  // prediction :
const triple = (n) => n * 3;  // prediction :

console.log(typeof sayHi);  // prediction :
console.log(sayHi); // prediction :
console.log(sayHi()); // prediction :
console.log(double(5)); // prediction :
console.log(triple(5)); // prediction :
console.log(typeof sayHi()); // prediction :
