//A Promise is an object that represents the eventual completion or failure of an asynchronous operation.
//The Promise represents the future result of that request.
/*
tates of a Promise
A Promise has three states:

    -Pending	 = Operation is still in progress.
    -Fulfilled	 = Operation completed successfully.
    -Rejected	 = Operation failed.
    Once a Promise is fulfilled or rejected, it is settled. Its state does not change again.
*/
//Creating a Promise
/*
const promise = new Promise((resolve, reject) => {
    // Asynchronous operation
});
*/

const promise = new Promise((resolve, reject) => {
    //resolve() fulfills the Promise
    resolve("Task completed successfully");

});
//.then() registers a callback to handle the fulfilled value.
//The .then() method is used to handle a fulfilled Promise.
//It receives a callback function.
promise.then((result) => {
    console.log(result);
});

/*
Important: How resolve() executes the then() callback

1. resolve() does NOT directly execute the then() callback.

2. It tells the Promise that the operation has completed
   successfully and provides the resolved value.

3. The Promise state changes from Pending to Fulfilled.

4. The then() callback is scheduled in the Microtask Queue.

5. The Event Loop checks whether the Call Stack is empty.

6. Once the Call Stack is empty, the Event Loop takes the
   callback from the Microtask Queue and executes it.

7. Finally, the output is displayed.
*/