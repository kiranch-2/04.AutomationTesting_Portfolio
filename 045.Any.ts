//sometimes, we may not know the exact type of a value in advance
/*
For example:
- Data received from an external API.
- Values received from a user.
- Data coming from a third-party library.
- Functions that do not return anything.
- Functions that never complete normally.
*/
//The any type tells TypeScript that a variable can contain any type of value.
//When we use any, TypeScript disables most type checking for that value.
let value: any;

value = 100;
console.log(value);

value = "Hello TypeScript";
console.log(value);

value = true;
console.log(value);

value = {
    name: "Rahul",
    age: 25
};

console.log(value);

//Using any with Different Operations
let data: any = "Hello TypeScript";

console.log(data.toUpperCase());

data = 100;

console.log(data.toFixed(2));
//Disadvantage of any
//let data: any = 100;

// TypeScript does not report an error here.
//console.log(data.toUpperCase());
//At runtime, JavaScript will produce an error
// because numbers do not have a toUpperCase() method.

//Important: We should avoid using any unnecessarily because it reduces the benefits of TypeScript
