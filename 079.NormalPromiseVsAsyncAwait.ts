/*
console.log("*****************************");
console.log("--- Promise  ----");

let myPromise11 = new Promise<string>((resolve, reject) => {

    resolve("Fulfilled");

});
myPromise11
    .then((result) => {
        console.log("--- In Then ----");

        console.log(result);
    })
*/

console.log("*****************************");
console.log("--- Async  ----");
function getData(): Promise<string> {

    return new Promise((resolve) => {

        setTimeout(() => {
            resolve("Data received successfully");
        }, 2000);
        console.log("---------End of getData----------");

    });

}
async function display(): Promise<void> {

    let result = await getData();

    console.log(result);
    console.log("End display");

}

display();
console.log("End");

//async/await often makes the code easier to read, 
// especially when multiple asynchronous operations are involved.