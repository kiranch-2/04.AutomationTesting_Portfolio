function getData(): Promise<number> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(10);
        }, 2000);
    });
}

getData()
    .then((result) => {
        console.log("First Then:", result);
        return result + 5;
    })
    .then((result) => {
        console.log("Second Then:", result);
        return result * 2;
    })
    .then((result) => {
        console.log("Third Then:", result);
    });