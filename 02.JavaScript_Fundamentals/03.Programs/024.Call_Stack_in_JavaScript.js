/*
The Call Stack is a mechanism used by JavaScript to manage function execution.

It follows the LIFO principle.

LIFO means Last In, First Out.

The function that enters the stack last is removed first.
*/
function first() {
    console.log("First function");
}

function second() {
    console.log("Second function");
    first();
}

second();
/*
Explanation
1. second() is called.
2. Its Execution Context enters the Call Stack.
3. Inside second(), first() is called.
4. The Execution Context of first() is pushed onto the Call Stack.
5. first() executes and is removed from the stack.
6. second() completes and is also removed.
//The Call Stack keeps track of the functions that are currently executing.
*/