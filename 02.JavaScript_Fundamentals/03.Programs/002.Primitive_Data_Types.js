//String: Used to store text.
let name = "Kiran";
//Number: Used to store integers and decimal numbers
let age = 25;
let price = 99.50;
//BigInt: Used to represent integers larger than the safe integer limit of the Number type.
let bigNumber = 12345678901234567890n;
//Boolean: Stores either true or false.
let isActive = true;
//Undefined: A variable that has been declared but 
// has not been assigned a value contains undefined.
let city;
console.log(city);
//Null: Represents the intentional absence of a value.
let selectedStudent = null;
//Symbol: Creates unique identifiers. It is useful when we need unique property keys in objects.
//Suppose two developers are working on the same object. Both want to add an id property.
let student = {};

student.id = 101;
student.id = 202;

console.log(student.id);
//The second value overwrites the first because both developers used the same property name.
//Symbol helps avoid this property name collision.
let id1 = Symbol("id");
let id2 = Symbol("id");

let student = {};

student[id1] = 101;
student[id2] = 202;

console.log(student[id1]); // 101
console.log(student[id2]); // 202

console.log(id1 === id2); // false
//Symbol is a primitive data type used to create unique identifiers. 
// It is commonly used as an object property key to prevent property name collisions.
/*
Even though both Symbols have the same description "id",
 they are different because every call to Symbol() creates a new unique Symbol.

The description is only a label; it does not determine the identity of the Symbol.

We use square brackets because the Symbol key is stored in a variable:
*/