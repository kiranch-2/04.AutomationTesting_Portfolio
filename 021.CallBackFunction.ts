//A Callback Function is a function that is passed as an argument to another function.



// callback: (message: string) => void
// This means the callback parameter accepts a function that:
// 1. Takes one parameter of type string.
// 2. Returns no value (void).
//
// Note: This is a Function Type Annotation, not an Arrow Function.



// This function accepts a string parameter called message
// and prints that message using console.log().
function displayMessage(message: string) {
    console.log(message);
}


// This function accepts a callback function as a parameter.
// The callback function must accept one string parameter
// and return void (no value).

// callback: (message: string) => void
// This means the callback parameter accepts a function that:
// 1. Takes one parameter of type string.
// 2. Returns no value (void).
//
// Note: This is a Function Type Annotation, not an Arrow Function.

function process(callback: (message: string) => void) {

    // Calls the callback function and passes the string
    // "Welcome to TypeScript" as an argument.
    // The displayMessage function passed as a callback
    // gets called, and this string is received in its message parameter.

    callback("Welcome to TypeScript \"CallBack Function\"");
}

process(displayMessage);

// **********   Arrow Function ***********
let display = (message: string): void => {
    console.log(message);
};

display("Hello TypeScript \"Arrow Function\"");