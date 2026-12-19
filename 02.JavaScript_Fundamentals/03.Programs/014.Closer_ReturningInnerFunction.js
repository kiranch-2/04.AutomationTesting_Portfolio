//Returning an Inner Function
// In JavaScript, we do not need to declare the return type of a function.
// A function can return any value, such as a number, string, object, or even another function.
// JavaScript determines the return value at runtime.

// In TypeScript, declaring the return type is also optional in most cases.
// TypeScript can automatically infer the return type of a function.
// However, we can explicitly specify the return type when needed.
// TypeScript checks the return type at compile time.

function outer() {
    let message = "Hello";

    function inner() {
        console.log(message);
    }

    return inner;
}

let result = outer();

result();  //Since result contains a function reference, we can call it using parentheses.

/*
The inner function can still access the message variable, 
even though the outer function has already finished executing.

This behavior is called Closure.
*/