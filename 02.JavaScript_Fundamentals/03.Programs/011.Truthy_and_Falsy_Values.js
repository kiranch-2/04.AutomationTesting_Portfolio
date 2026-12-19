/*
Falsy Values
The following values are falsy:
- false
- 0
- -0
- 0n
- ""
- null
- undefined
- NaN
*/
let name = "";

if (name) {
    console.log("Name exists");
} else {
    console.log("Name is empty");
}

//Truthy Values
//Most other values are truthy.
if ("Hello") {
    console.log("Truthy");
}

if ([]) {
    console.log("Array is Truthy");
}

if ({}) {
    console.log("Object is Truthy");
}