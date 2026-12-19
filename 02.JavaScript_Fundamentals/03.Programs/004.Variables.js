/*
JavaScript provides three keywords to declare variables:
- var
- let
- const
*/
/*
Features of var:
- Function-scoped.
- Can be redeclared.
- Can be reassigned.
- Hoisted and initialized with undefined.

*/
var name = "Kiran";
name = "Kiran1";

var name = "Rahul";

console.log(name);

/*
Features of let:
- Block-scoped.
- Cannot be redeclared in the same scope.
- Can be reassigned.
- Hoisted, but remains in the Temporal Dead Zone until its declaration is executed.
*/
let age = 25;
//let age = 625;
age = 30;

console.log(age);

/*
Features of const:
- Block-scoped.
- Cannot be redeclared in the same scope.
- Cannot be reassigned.
- Must be initialized when declared.
*/
const country = "India";
//country = "India1";
console.log(country);

//Important: const With Objects and Arrays
//we are modifying a property of the existing object.
//We are not assigning a new object to the variable.
const student = {
    name: "Kiran"
};

student.name = "Rahul";

console.log(student.name);

//---------------
//Not Allowed
//student = {
//    name: "Rahul"
//};

//The same rule applies to arrays.
const numbers = [10, 20, 30];

numbers.push(40);

console.log(numbers);

//But assigning a new array is not allowed

//numbers = [50, 60, 70];

//Remember: const prevents reassignment of the variable,
//  not modification of the contents of an object or array.