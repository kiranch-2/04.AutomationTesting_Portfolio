/*
The Microtask Queue holds microtasks that are ready to run.

Examples include:
- Promise .then() callbacks.
- Promise .catch() callbacks.
- Promise .finally() callbacks.
- queueMicrotask() callbacks.
*/
console.log("Start");

Promise.resolve().then(() => {
    console.log("Promise");
});

console.log("End");