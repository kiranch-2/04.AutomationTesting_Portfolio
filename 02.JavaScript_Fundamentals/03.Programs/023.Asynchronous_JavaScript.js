console.log("First");
//setTimeout() schedules a callback to run after approximately 2 seconds.
setTimeout(() => {
    console.log("Second");
}, 2000);
//When the timer has expired and the callback can be processed, it is placed in the task queue.
//JavaScript does not wait for those 2 seconds.
console.log("Third");