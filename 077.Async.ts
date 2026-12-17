/*
async and await are used to work with asynchronous operations.
They provide a cleaner and easier way to 
write asynchronous code compared to chaining multiple .then() methods.
*/

console.log("*****************************");
console.log("--- Async ----");
async function greet(): Promise<string> {
    return "Hello TypeScript";
}

greet().then((result) => {
    console.log(result);
});

//Notice that even though we returned a string, 
// the async function automatically wraps the returned value in a Promise.
