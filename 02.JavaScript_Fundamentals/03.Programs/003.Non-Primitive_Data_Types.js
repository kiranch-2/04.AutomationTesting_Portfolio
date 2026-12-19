/*
Non-primitive data types can store collections of data or more complex structures.
Examples:
- Object
- Array
- Function
*/

//Important: In JavaScript, arrays and functions are also objects internally.

let student = {
    name: "Kiran",
    age: 25
};

let numbers = [10, 20, 30];

function greet() {
    console.log("Hello");
}

console.log(typeof "Hello");      // string
console.log(typeof 100);          // number
console.log(typeof true);         // boolean
console.log(typeof undefined);    // undefined
console.log(typeof 123n);         // bigint
console.log(typeof Symbol("id")); // symbol
console.log(typeof {});           // object
console.log(typeof []);           // object
console.log(typeof function(){}); // function
console.log(typeof null);         // object
