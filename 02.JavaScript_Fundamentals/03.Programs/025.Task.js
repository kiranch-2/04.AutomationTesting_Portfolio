console.log("***********  Task Queue ***********  ")
console.log("Start");

setTimeout(() => {
    console.log("Timer");
}, 0);

console.log("End");
//Even with a delay of 0, the callback does not execute immediately.