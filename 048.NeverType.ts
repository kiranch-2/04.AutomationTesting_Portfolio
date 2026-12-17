/*
The never type represents a value that never occurs.

It is generally used for functions that never complete normally.
/*
/*
- A function that always throws an error.
- A function that never stops executing because it contains an infinite loop.
In simple words:
never indicates that a function cannot reach a normal return point.
*/

//never: Useful in error-handling functions and exhaustive type checking.
function throwError(): never {
    throw new Error("Something went wrong");
}

throwError();
//--------------------------------

function runForever(): never {
    while (true) {
        console.log("Running...");
    }
}

runForever();