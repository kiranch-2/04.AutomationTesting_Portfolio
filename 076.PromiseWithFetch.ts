console.log("*****************************");
console.log("--- Promise with fetch() ----");
function getUser(): Promise<any> {

    return new Promise((resolve, reject) => {

        fetch("https://jsonplaceholder.typicode.com/users/1")

            .then((response) => {

                if (response.ok) {
                    console.log("--- response ok ----");
                    resolve(response);

                }
                else {
                    console.log("--- getUser promis failed ----");
                    reject("Request Failed");

                }

            })
            .catch((error) => {
                console.log("--- fetch failed ----");
                reject(error);

            });

    });

}

getUser()
    .then((result) => {
        console.log("--- getuser then success ----");
        console.log("Success:", result);

    })
    .catch((error) => {
        console.log("--- getuser then catch ----");
        console.log("Error:", error);

    });