/*
The unknown type is also used when we do not know the exact type of a value.
However, it is safer than any.

In simple words:
unknown allows us to store values of any type, but it does not allow us to use those values without checking their types first
*/
//Just like any, unknown can store different types of values.
let data: unknown;

data = 100;
console.log(data);

data = "Hello TypeScript";
console.log(data);

data = true;
console.log(data);

//Using a Method with unknown
/*let data: unknown = "Hello TypeScript";

// Error
 console.log(data.toUpperCase());
 */

//Correct Approach :This is an example of Type Narrowing.
let data1: unknown = "Hello TypeScript";

if (typeof data1 === "string") {
    console.log(data1.toUpperCase());
}