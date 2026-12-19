/*
Suppose we need to perform three tasks:
1. First, get User data.
2. Then, get Posts of that User.
3. Finally, get Comments of that User.
The second task depends on the first task, and the third task depends on the User data as well.

Therefore, we use multiple await statements.
*/

function getUser() {
    return new Promise((resolve) => {

        setTimeout(() => {
            console.log("User data received");
            resolve({ id: 1, name: "Kiran" });
        }, 1000);

    });
}

function getPosts(userId) {
    return new Promise((resolve) => {

        setTimeout(() => {
            console.log("Posts received for user:", userId);
            resolve(["Post 1", "Post 2"]);
        }, 1000);

    });
}

function getComments(userId) {
    return new Promise((resolve) => {

        setTimeout(() => {
            console.log("Comments received for user:", userId);
            resolve(["Comment 1", "Comment 2"]);
        }, 1000);

    });
}

async function getAllData() {

    let user = await getUser();

    let posts = await getPosts(user.id);

    let comments = await getComments(user.id);

    console.log(user);
    console.log(posts);
    console.log(comments);

}

getAllData();