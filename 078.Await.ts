/*
The await keyword is used inside an async function to wait for a Promise to settle.
It pauses the execution of that async function until the Promise settles.
It does not block the entire JavaScript program.
*/
console.log("*****************************");
console.log("--- Await ----");
function getData(): Promise<string> {

    return new Promise((resolve) => {

        setTimeout(() => {
            resolve("Data received successfully");
        }, 2000);
        console.log("---------End of getData----------");

    });

}
//The async keyword allows us to use await inside this function.
async function displayData(): Promise<void> {

    console.log("Fetching data...");
    //The function waits until the Promise returned by getData() settles.
    //When the Promise is fulfilled, 
    //its resolved value is assigned to result.
    let result = await getData();

    console.log(result);
    console.log("---------End of displayData----------");

}

displayData();
console.log("---------Reached to End----------");
