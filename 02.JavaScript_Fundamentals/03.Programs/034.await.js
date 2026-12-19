//The await keyword is used inside an async function to wait for a Promise to settle.

//When the Promise fulfills, await gives us its fulfillment value.
function getData() {
    return new Promise((resolve) => {

        setTimeout(() => {
            resolve("Data received");
        }, 2000);

    });
}

async function displayData() {

    console.log("Waiting...");

    let result = await getData();

    console.log(result);
}

displayData();
console.log("***********");