
// ==========================================
// TypeScript Lecture 2: Variables
// Topics: let, const, var, Type Inference,
// Type Annotation, Naming Conventions and Scope
// ==========================================


// ------------------------------------------
// 1. Variable Declaration using let
// ------------------------------------------

// let is used to declare a variable.
// We can change its value later.

let age: number = 49;

console.log("Age:", age);

// Changing the value of age
age = 50;

console.log("Updated Age:", age);


// ------------------------------------------
// 2. Variable Declaration using const
// ------------------------------------------

// const is used when the value should not
// be reassigned after initialization.

const country: string = "India";

console.log("Country:", country);

// We cannot assign a new value to country.
// country = "USA"; // This will give an error.


// ------------------------------------------
// 3. Variable Declaration using var
// ------------------------------------------

// var is the older way of declaring variables.
// Its scope is function-level, not block-level.

var city: string = "Nagpur";

console.log("City:", city);

// We can change the value of a var variable.
city = "Pune";

console.log("Updated City:", city);


// ------------------------------------------
// 4. Type Inference
// ------------------------------------------

// TypeScript automatically identifies the data type
// from the value assigned to the variable.

// Here, TypeScript infers that marks is a number.
let marks = 85;

console.log("Marks:", marks);

// marks = "Eighty Five";
// Error: A number variable cannot store a string.


// ------------------------------------------
// 5. Type Annotation
// ------------------------------------------

// We explicitly specify the data type
// using a colon (:).

let studentName: string = "Rahul";
let percentage: number = 90.5;
let isPassed: boolean = true;

console.log("Student Name:", studentName);
console.log("Percentage:", percentage);
console.log("Passed:", isPassed);


// ------------------------------------------
// 6. Block Scope using let
// ------------------------------------------

// A variable declared with let inside a block
// can be accessed only within that block.

let score: number = 100;

if (true) {

    // This is a separate block.
    // This score is different from the outer score.
    let score: number = 200;

    console.log("Inside Block Score:", score);
}

// The outer score remains unchanged.
console.log("Outside Block Score:", score);


// ------------------------------------------
// 7. Block Scope using var
// ------------------------------------------

// var does not follow block scope.
// A var variable declared inside an if block
// can also be accessed outside that block.

var total: number = 10;

if (true) {

    // This refers to the same var variable.
    var total: number = 20;

    console.log("Inside Block Total:", total);
}

// The same var variable is accessed here.
console.log("Outside Block Total:", total);


// ------------------------------------------
// 8. Naming Conventions
// ------------------------------------------

// camelCase is commonly used for variable names.

let studentAge: number = 21;
let firstName: string = "Amit";

console.log("Student Age:", studentAge);
console.log("First Name:", firstName);

// UPPER_SNAKE_CASE is commonly used
// for constants whose values are fixed.

const MAX_MARKS: number = 100;

console.log("Maximum Marks:", MAX_MARKS);


// ------------------------------------------
// 9. Variable Scope: Function Scope
// ------------------------------------------

// var is function-scoped.
// This means a var variable declared inside
// a function is available throughout that function.
//
// We will study functions separately in a later lecture.
// This example is included only to demonstrate scope.

functionScopeExample();

function functionScopeExample(): void {

    var subject: string = "TypeScript";

    console.log("Subject inside function:", subject);
}

// subject cannot be accessed outside the function.
// console.log(subject); // This will give an error.




//powershell
//npx.cmd tsc .\002.Varibles.ts
//node .\002.Varibles.js


