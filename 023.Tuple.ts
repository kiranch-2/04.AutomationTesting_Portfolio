export {};

/*
A tuple is a special type of array in which we define the type of each element and its position.

In a normal array, all elements generally follow the same declared element type.

In a tuple, different positions can have different types.
*/

console.log();
console.log("******  Creating Tuple  ********* ");
let person: [string, number] = ["Amit", 25];
console.log(person);

console.log("---------------");
console.log("******  Accessing  Tuple Element ********* ");

console.log(person[0]);
console.log(person[1]);

console.log("---------------");
console.log("******  Modifying Tuple Elements ********* ");
person[0] = "Ravi";
person[1] = 30;

console.log(person);

console.log("---------------");
console.log("******  Optional Tuple Elements ********* ");
let person1: [string, number, boolean?];

person1 = ["Amit", 25];
console.log(person);
person1 = ["Ravi", 30, true];
console.log(person1);



//A readonly tuple cannot be modified after initialization.
console.log("---------------");
console.log("******  Readonly Tuples ********* ");

let person2: readonly [string, number] = ["Amit", 25];
console.log(person2);
//person2[0] = "Ravi";
console.log("---------------");
console.log("******  Readonly Tuples ********* ");