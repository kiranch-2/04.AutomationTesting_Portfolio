
// ============================================
// CONDITIONAL STATEMENTS IN TYPESCRIPT
// ============================================


// --------------------------------------------
// 1. SIMPLE IF STATEMENT
// --------------------------------------------

console.log("----- SIMPLE IF STATEMENT -----");

let age: number = 20;

// Check whether age is 18 or above
if (age >= 18) {
    console.log("Eligible for Voting");
}


// --------------------------------------------
// 2. IF-ELSE STATEMENT
// --------------------------------------------

console.log("----- IF-ELSE STATEMENT -----");

let number: number = 15;

// Check whether number is even or odd
if (number % 2 == 0) {
    console.log("Even Number");
}
else {
    console.log("Odd Number");
}


// --------------------------------------------
// 3. IF-ELSE-IF LADDER
// --------------------------------------------

console.log("----- IF-ELSE-IF LADDER -----");

let marks: number = 82;

// Check student grade based on marks
if (marks >= 90) {
    console.log("Grade A");
}
else if (marks >= 75) {
    console.log("Grade B");
}
else if (marks >= 60) {
    console.log("Grade C");
}
else if (marks >= 40) {
    console.log("Grade D");
}
else {
    console.log("Fail");
}


// --------------------------------------------
// 4. NESTED IF STATEMENT
// --------------------------------------------

console.log("----- NESTED IF STATEMENT -----");

let studentAge: number = 20;
let hasID: boolean = true;

// First check age
if (studentAge >= 18) {

    // Check ID only if age is 18 or above
    if (hasID == true) {
        console.log("You can vote.");
    }
    else {
        console.log("Please bring your ID.");
    }

}
else {
    console.log("You are not eligible to vote.");
}


// ============================================
// END OF PROGRAM
// ============================================
