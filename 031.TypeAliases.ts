export{};

/*
TypeScript is a strongly typed programming language built 
on top of JavaScript. It allows us to define the type of
data that a variable, function, object, or parameter can hold.
*/
/*
Why do we use a Type System?
- It helps us identify mistakes while writing code.
- It makes programs easier to understand.
- It improves code quality and reliability.
- It provides better suggestions and autocomplete in editors.
- It is especially useful in large applications and automation frameworks.
*/
//A Type Alias allows us to create a new name for an existing type.
//We use the type keyword to define a type alias.

//Type aliases are useful when we want to reuse 
// the same type definition in different parts of a program.

type StudentAge = number;

let age: StudentAge = 20;

console.log(age);

console.log("*****************************");

//Type Alias for an Object
console.log("---------   Type Alias for an Object ---------");
type Student = {
    name: string;
    age: number;
    course: string;
};

let student1: Student = {
    name: "Rahul",
    age: 21,
    course: "Computer Science"
};

console.log(student1.name);
console.log(student1.age);
console.log(student1.course);
console.log("*****************************");

//Type Alias for a Function
//We can also create a type alias for a function.
console.log("---------   Type Alias for a Arrow Function ---------");
//Here, Calculate defines the function structure:
//- It accepts two number parameters.
//- It returns a number.

type Calculate = (a: number, b: number) => number;

let add: Calculate = (a, b) => {
    return a + b;
};

console.log(add(10, 20));

console.log("*****************************");
console.log("---------   Type Alias for a Normal Function ---------");
type Calculate1 = (a: number, b: number) => number;

let add: Calculate1 = function(a, b) {
    return a + b;
};

console.log(add(10, 20));
console.log("*****************************");
