export{};

//An object stores related information in the form of key-value pairs.
//For example, we can store a student's name, age, and marks in one object.

// Creating an Object
console.log("---------------");
console.log("******  Creating an Object ********* ");
let student = {
    name: "Amit",
    age: 22,
    marks: 85
};

console.log(student);

//Accessing Object Properties
//We can access object properties using dot notation.
console.log("---------------");
console.log("******  Accessing Object Properties ********* ");
let student1 = {
    name: "Amit",
    age: 22,
    marks: 85
};

console.log(student1.name);
console.log(student1.age);
console.log(student1.marks);

//We can also use square bracket notation:

console.log(student1["name"]);
console.log(student1["age"]);
console.log(student1["marks"]);
console.log("---------------");

//Modifying Object Properties
//We can change the value of an existing property.
console.log("---------------");
console.log("******  Modifying Object Properties ********* ");
let student2 = {
    name: "Amit",
    age: 22,
    marks: 85
};

student2.marks = 90;

console.log(student2.marks);

//26. Adding a New Property
//JavaScript objects allow properties to be added dynamically.
// However, TypeScript checks the declared object type.
console.log("---------------");
console.log("******  Adding a New Property ********* ");
let student3: {
    name: string;
    age: number;
    city?: string;
} = {
    name: "Amit",
    age: 22
};

student3.city = "Nagpur";

console.log(student3);


//Using Type Alias -------- "type keword ""
//A type alias allows us to create a reusable name for a type.
//Cannot be reopened for declaration merging.
//Can represent objects and other types, such as unions and tuples
console.log("---------------");
console.log("******  Using Type Alias ********* ");
type Student = {
    name: string;
    age: number;
    marks: number;
};

let student4: Student = {
    name: "Amit",
    age: 22,
    marks: 85
};

let student5: Student = {
    name: "Ravi",
    age: 23,
    marks: 90
};

console.log(student4);
console.log(student5);


// Using Interface
//An interface is another way to define the structure of an object.
//Primarily describes object structures.
//Supports declaration merging
console.log("---------------");
console.log("******  Using Interface ********* ");
interface Student1 {
    name: string;
    age: number;
    marks: number;
}

let student6: Student1 = {
    name: "Amit",
    age: 22,
    marks: 85
};

console.log(student6);

//Optional Properties
//An optional property is a property that an object may or may not contain.
//We use the ? symbol to define an optional property.
console.log("---------------");
console.log("******  Optional Properties ********* ");

type Student2 = {
    name: string;
    age: number;
    city?: string;
};

let student7: Student2 = {
    name: "Amit",
    age: 22
};

let student8: Student2 = {
    name: "Ravi",
    age: 23,
    city: "Nagpur"
};

console.log(student7);
console.log(student8);

//Readonly Properties
//The readonly keyword prevents a property from being reassigned after the object is created.
console.log("---------------");
console.log("******  Readonly Properties ********* ");

type Student3 = {
    readonly id: number;
    name: string;
};

let student9: Student3 = {
    id: 101,
    name: "Amit"
};
//student9.id = 102; error
student9.name = "Ravi";

console.log(student9);