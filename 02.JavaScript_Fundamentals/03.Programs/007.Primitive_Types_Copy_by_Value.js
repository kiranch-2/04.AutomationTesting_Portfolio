//When we assign a primitive value to another variable, its value is copied.
let a = 10;

let b = a;

b = 20;

console.log(a);
console.log(b);

/*
Here, a and b contain independent values.
Changing b does not affect a.
*/