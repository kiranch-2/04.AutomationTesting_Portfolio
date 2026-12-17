function task1(): Promise<string> {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Task 1 completed");
            resolve("Result 1");
        }, 1000);
    });
}

function task2(): Promise<string> {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Task 2 completed");
            resolve("Result 2");
        }, 1000);
    });
}

function task3(): Promise<string> {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Task 3 completed");
            resolve("Result 3");
        }, 1000);
    });
}

task1()
    .then((result1) => {
        console.log(result1);
        return task2();
    })
    .then((result2) => {
        console.log(result2);
        return task3();
    })
    .then((result3) => {
        console.log(result3);
    });