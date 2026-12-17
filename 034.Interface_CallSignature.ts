//A Call Signature is used when the object itself should behave like a function


console.log("*****************************");
console.log("---  Call Signature ----");
interface Calculator {
    (a: number, b: number): number;
}
let add: Calculator = (a, b) => {
    return a + b;
};

console.log(add(15, 25));
console.log("*****************************");
console.log("--- Method Signature ----");
interface Calculator1 {
    add(a: number, b: number): number;
}
/*
// In Call Signature
let add1: Calculator1 = (a, b) => {
return a + b;
};
*/
// In Method Signature
let calc: Calculator = {
    add(a, b) {
        return a + b;
    }
};

console.log(calc.add(10, 20));

//In the first example, we create a variable that directly stores a function.
//In the second example,we create an object containing a method.

console.log("*****************************");
//Multiple Call Signatures
//function overloading
console.log("--- Multiple Call Signatures ----");
console.log("--- function overloading ----");

//An interface can contain multiple call signatures.
//This is useful when we want to describe a function that can be called in different ways.
interface Formatter {
    (value: string): string;
    (value: number): string;
}

let format: Formatter = (value: string | number): string => {
    return String(value);
};

console.log(format("Hello"));
console.log(format(100));

//Here, the function accepts either a string or a number and returns a string.

//This is an example of function overloading through call signatures.