//undefined
//A variable is undefined when it has been declared but no value has been assigned.
let name;

console.log(name);
//------------------------
//null
//null represents an intentional absence of a value

let selectedStudent = null;
console.log(selectedStudent);
//-----------------------
let a;
let b = null;

console.log(typeof a); // undefined
console.log(typeof b); // object
//Remember: null is a primitive data type even though typeof null returns "object"