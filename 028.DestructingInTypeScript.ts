export{};
//Destructuring in TypeScript

//Destructuring is a convenient way to extract 
// values from arrays or properties from objects 
// and store them in separate variables.
console.log("******  Destructuring an Array ********* ");
let numbers: number[] = [10, 20, 30];

let [a, b, c] = numbers;

console.log(a);
console.log(b);
console.log(c);
//Without destructuring, we would write:
let aa = numbers[0];
let bb = numbers[1];
let cc = numbers[2];

//We can skip elements by leaving an empty position
console.log("******  Skipping Array Elements ********* ");
let numbers1: number[] = [10, 20, 30];

let [a1, , c1] = numbers1;

console.log(a1);
console.log(c1);

//We can provide a default value if an element is missing.
console.log("---------------");
console.log("******  Default Values in Array Destructuring ********* ");
let numbers2: number[] = [10];

let [a2, b2 = 20] = numbers2;

console.log(a2);
console.log(b2);

// ***********  Object Destructuring **********
console.log("---------------");
console.log("******  Object Destructuring ********* ");
let student = {
    name: "Amit",
    age: 22,
    marks: 85
};

let { name, age, marks } = student;

console.log(name);
console.log(age);
console.log(marks);

//Renaming Variables During Destructuring
console.log("---------------");
console.log("******  Renaming Variables During Destructuring ********* ");
let student1 = {
    name: "Amit",
    age: 22
};

let { name: studentName, age: studentAge } = student1;

console.log(studentName);
console.log(studentAge);

//Default Values in Object Destructuring
console.log("---------------");
console.log("******  Default Values in Object Destructuring ********* ");

let student3: {
    name1: string;
    age1: number;
    city?: string;
}= {
    name1: "Rahul",
    age1: 24
};



let { name1, city = "Nagpur" } = student3;

console.log(name);
console.log(city);