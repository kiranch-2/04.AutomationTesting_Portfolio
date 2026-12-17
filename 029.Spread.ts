export{}

//The spread operator is represented by three dots (...).
//It expands the elements of an array or the properties of an object.
console.log("******  Spread Operator with Array ********* ");
let numbers1: number[] = [10, 20, 30];

let numbers2: number[] = [...numbers1, 40, 50];
console.log(numbers2);


//The spread operator copies the existing properties into a new object.
console.log("---------------");
console.log("******  Spread Operator with Objects ********* ");
let student = {
    name: "Amit",
    age: 22
};

let newStudent = {
    ...student,
    city: "Nagpur"
};

console.log(newStudent);