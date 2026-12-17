
//But sometimes we want to restrict a variable
//  so that it can accept only a few specific values.

//A Literal Type allows us to specify the exact value that a variable can contain.

//String Literal Type
let direction: "left" | "right" | "up" | "down";

direction = "left";

console.log(direction);

direction = "right";

console.log(direction);
// Error
//direction = "center";

console.log("*****************************");
console.log("--- Number Literal Types ----");
//Number Literal Types
let rating: 1 | 2 | 3 | 4 | 5;

rating = 5;

console.log("Rating:", rating);

rating = 3;

console.log("Rating:", rating);
// Error
//rating = 6;

console.log("*****************************");
console.log("--- Boolean Literal Types ----");
//Boolean Literal Types
let isActive: true;

isActive = true;

// Error
// isActive = false;

console.log(isActive);


console.log("*****************************");
console.log("--- Boolean Literal Types ----");
//Boolean Literal Types
//Literal Types with Type Aliases
type TestStatus = "passed" | "failed" | "skipped";

let loginTest: TestStatus = "passed";
let paymentTest: TestStatus = "failed";
let searchTest: TestStatus = "skipped";

console.log("Login Test:", loginTest);
console.log("Payment Test:", paymentTest);
console.log("Search Test:", searchTest);

console.log("*****************************");
console.log("--- Literal Types with Functions ----");
//Literal Types with Functions
type UserRole = "admin" | "manager" | "customer";

function login(role: UserRole): void {
    console.log("Logging in as:", role);
}

login("admin");
login("customer");


console.log("*****************************");
type BrowserName = "chromium" | "firefox" | "webkit";

function launchBrowser(browser: BrowserName): void {
    console.log("Launching Browser:", browser);
}

launchBrowser("chromium");
launchBrowser("firefox");
launchBrowser("webkit");