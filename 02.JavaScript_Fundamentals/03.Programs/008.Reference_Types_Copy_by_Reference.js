/*
Objects and arrays are reference types.
When we assign an object to another variable, 
the reference to the same object is copied.
*/
let student1 = {
    name: "Kiran"
};

let student2 = student1;

student2.name = "Rahul";

console.log(student1.name);
console.log(student2.name);
/*
Because both variables refer to the same object in memory.
Changing the object through student2 also affects what we see through student1.
*/