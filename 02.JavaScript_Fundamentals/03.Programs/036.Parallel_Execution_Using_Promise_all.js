/*
Suppose we need data from three different sources:
- Users
- Products
- Orders
These three tasks do not depend on one another.

We do not need to wait for one task to finish before starting the next task.

In this situation, we can use Promise.all().
*/

function getUsers() {
    return new Promise((resolve) => {

        setTimeout(() => {
            resolve("Users received");
        }, 1000);

    });
}

function getProducts() {
    return new Promise((resolve) => {

        setTimeout(() => {
            resolve("Products received");
        }, 1000);

    });
}

function getOrders() {
    return new Promise((resolve) => {

        setTimeout(() => {
            resolve("Orders received");
        }, 1000);

    });
}

async function getAllData() {

    let results = await Promise.all([
        getUsers(),
        getProducts(),
        getOrders()
    ]);

    console.log(results);

}

getAllData();