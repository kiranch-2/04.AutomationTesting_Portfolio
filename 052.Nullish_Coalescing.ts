//Nullish Coalescing provides a default value 
// only when the original value is null or undefined.
//*******************************************
console.log("*****************************");
console.log("--- Nullish Coalescing operator ----");
let city: string | null = null;

let result = city ?? "Unknown City";

console.log(result);
//------------------------
//Because the value is available, the default value is not used.
let city: string | null = "Nagpur";

let result = city ?? "Unknown City";

console.log(result);


/*
The OR operator uses the default value when the original value is falsy.

Falsy values include:
- false
- 0
- "" (empty string)
- null
- undefined
- NaN
*/
/*
The Nullish Coalescing operator uses the default value only when the original value is:
- null
- undefined
*/

//*******************************************
console.log("*****************************");
console.log("--- ?? and || operator ----");
let score = 0;

let result1 = score || 100;
let result2 = score ?? 100;

console.log("Using OR:", result1);
console.log("Using Nullish Coalescing:", result2);


//*******************************************
console.log("*****************************");
console.log("--- Combining Optional Chaining and Nullish Coalescing ----");
//Combining Optional Chaining and Nullish Coalescing
type User = {
    name: string;
    address?: {
        city?: string;
    };
};

let user: User = {
    name: "Rahul"
};

let city1 = user.address?.city ?? "Unknown City";

console.log("User Name:", user.name);
console.log("City:", city1);