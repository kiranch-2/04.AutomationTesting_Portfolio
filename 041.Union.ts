/*
A Union Type allows a variable to accept values belonging to one or more specified types.

We use the pipe symbol (|) to create a Union Type.

In simple words:

Union means OR. A value can belong to any one of the specified types.

*/
let studentId: number | string;

studentId = 101;

console.log(studentId);

studentId = "STU102";

console.log(studentId);


console.log("*****************************");
console.log("--- Union Type with Multiple Types ----");
//Union Type with Multiple Types
//A Union Type can contain more than two types.
let value: string | number | boolean;

value = "Hello";
console.log(value);

value = 100;
console.log(value);

value = true;
console.log(value);

console.log("*****************************");
console.log("--- Union Types with Type Aliases ----");
//Union Types with Type Aliases
//We can combine Type Aliases with Union Types to create reusable custom types.
type ID = number | string;

let employeeId: ID = 101;
let customerId: ID = "CUST202";

console.log("Employee ID:", employeeId);
console.log("Customer ID:", customerId);


console.log("*****************************");
console.log("--- Union Types with Type Aliases ----");
//Union Types with Functions
//Union Types are also useful when a function
//  needs to accept different types of arguments.

function displayId(id: number | string): void {
    console.log("ID:", id);
}

displayId(101);
displayId("EMP202");

console.log("*****************************");
console.log("--- Type Narrowing with Union Types ----");
//Type Narrowing with Union Types
//This process of checking a value and reducing its possible types is called Type Narrowing.
function displayValue(value: string | number): void {
//Because TypeScript does not know whether value is a string or a number.
//We must first check its type.
    if (typeof value === "string") {
        console.log(value.toUpperCase());
    }
    else {
        console.log(value * 2);
    }
}

displayValue("hello");
displayValue(25);
console.log("*****************************");
console.log("--- Practical Example: User Roles ----");

type UserRole = "admin" | "customer" | "manager";

function displayRole(role: UserRole): void {
    console.log("User Role:", role);
}

displayRole("admin");
displayRole("customer");
displayRole("manager");