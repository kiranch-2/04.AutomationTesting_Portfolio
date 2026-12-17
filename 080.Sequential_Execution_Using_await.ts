//async/await often makes the code easier to read, 
// especially when multiple asynchronous operations are involved.
function task1(): Promise<string> {

    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Task 1 completed");
        }, 1000);
    });

}

function task2(): Promise<string> {

    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Task 2 completed");
        }, 1000);
    });

}

async function executeTasks(): Promise<void> {

    let result1 = await task1();

    console.log(result1);

    let result2 = await task2();

    console.log(result2);

}

executeTasks();