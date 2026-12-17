//A Promise is an object that represents the eventual completion or
//  failure of an asynchronous operation.
/*
In simple words, sometimes a task takes time to complete.

For example:
- Fetching data from a server.
- Reading a file.
- Sending a request to an API.
- Loading information from a database.
Instead of waiting for the operation to finish and blocking other work, JavaScript allows us to handle it asynchronously.

A Promise represents the result that will be available in the future.
*/
/*
1. Pending: The operation has not completed yet.
2. Fulfilled: The operation completed successfully.
3. Rejected: The operation failed.
*/
//Creating a Promise
/*
We can create a Promise using the Promise constructor.

The Promise constructor accepts a callback function with two parameters:
- resolve – used when the operation is successful.
- reject – used when the operation fails.
*/

console.log("*****************************");
console.log("--- Create a Promise ----");
let myPromise = new Promise<string>((resolve, reject) => {

    resolve("Operation Successful");

});
//The then() method executes when the Promise is fulfilled.
myPromise.then((result) => {
    console.log(result);
});
console.log("*****************************");
console.log("--- Promise with Reject ----");

let myPromise1 = new Promise<string>((resolve, reject) => {

    reject("Something went wrong");

});

myPromise1
    .then((result) => {
        console.log("--- In Then ----");

        console.log(result);
    })
    .catch((error) => {
        console.log("--- In Catch ----");
        console.log(error);
    });

    
console.log("*****************************");
console.log("--- Promise with setTimeout() ----");
function getData(): Promise<string> {

    return new Promise((resolve) => {

        setTimeout(() => {
            resolve("Data received successfully");
        }, 2000);

    });

}

getData()
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    })
    .finally(() => {
        console.log("Operation completed");
    });

console.log("Fetching data...");



/*
Important Promise Methods
- then() – handles successful completion.
- catch() – handles failure.
- finally() – executes after the Promise settles, whether successful or failed.
*/

