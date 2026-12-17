/*
We will fetch actual data from a public testing API.
We will use JSONPlaceholder, which provides sample API data for learning and practice.

API URL:
https://jsonplaceholder.typicode.com/users

This API returns multiple user objects.
*/
interface User {
    id: number;
    name: string;
    username: string;
    email: string;
}
// An async function always returns a Promise.
async function getUsers(): Promise<void> {

    try {

        // Send API request
        let response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        // Check HTTP response status
        if (!response.ok) {
            throw new Error("HTTP Error: " + response.status);
        }

        // IMPORTANT : Store all API records in an array
        let users: User[] = await response.json();

        console.log("Total Users:", users.length);

        // Display all users
        users.forEach((user) => {
            console.log(
                user.id,
                user.name,
                user.email
            );
        });

    }
    catch (error) {

        console.log("Error fetching users:", error);

    }

}

getUsers();