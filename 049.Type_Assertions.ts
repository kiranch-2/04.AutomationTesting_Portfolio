//We can use Type Assertion to tell TypeScript that we know this value is a string.
//Type Assertion is a way of telling the TypeScript c
// ompiler to treat a value as a particular type.

console.log("*****************************");
console.log("--- Type Assertion Using the as Keyword ----");
//Type Assertion Using the as Keyword
let message: unknown = "Hello TypeScript";

let result = message as string;

console.log(result.toUpperCase());

console.log("*****************************");
console.log("--- Type Assertion Using Angle Bracket Syntax ----");
let message: unknown = "Welcome to TypeScript";

let result = <string>message;

console.log(result.toUpperCase());

console.log("*****************************");
console.log("--- Type Assertion vs Type Conversion ----");

//Type Assertion vs Type Conversion
//The original value remains a string.
let value: unknown = "100";

let result = value as string;

console.log(result);

//ype Conversion
//Type Conversion actually converts a value from one type to another.
//Here, Number() converts the string "100" into the number 100.

/*
Main Difference
- Type Assertion changes how TypeScript understands a value.
- Type Conversion changes the actual value's runtime representation or type.
*/
let value: string = "100";

let result: number = Number(value);

console.log(result);

//Double Type Assertion
/*
Sometimes TypeScript does not allow us to directly assert one type as another 
because the types are not sufficiently compatible.

In certain situations, we can use an intermediate unknown assertion.

*/
let value = "Hello";

let result = value as unknown as number;
/*
This tells TypeScript to treat the value as unknown first and then as number.

However, the actual value is still a string.

This is a potentially unsafe technique and should be avoided unless there is a specific reason.
*/