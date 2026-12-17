export{};

/*
- Spread expands elements.
- Rest collects multiple elements or arguments.
- The same ... syntax is used for both, but its purpose depends on where it appears
*/

//The rest operator also uses three dots (...), but its purpose is different.

//It collects multiple values into a single array.

//Here the rest parameter collects all the arguments into an array named numbers.
function displayNumbers(...numbers: number[]) {
    console.log(numbers);
}

displayNumbers(10, 20, 30, 40);

console.log("---------------");
console.log("******  Spread Operator with Objects ********* ");
export {};

// Rest Operator in Object Destructuring

console.log("****** Rest Operator in Object Destructuring ********* ");

let student = {
    name: "Amit",
    age: 22,
    city: "Nagpur",
    marks: 85
};

// Extract name and store remaining properties in rest
let { name, ...other } = student;

console.log(name);
console.log(other);