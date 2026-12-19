//Double Equals (==)
//The double equals operator compares values after performing type conversion when necessary.
let a = 10;
let b = "10";

console.log(a == b);
//Because JavaScript converts the string "10" into a number before comparison.
//----------------------------
//Triple Equals (===)
let a1 = 10;
let b1 = "10";

console.log(a1 === b1);
/*
Because:
- a is a number.
- b is a string.
Their types are different.
*/