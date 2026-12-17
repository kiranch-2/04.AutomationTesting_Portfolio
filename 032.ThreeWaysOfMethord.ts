//032.ThreeWaysOfMethord.ts

console.log("*****************************");
console.log("---------   Method Shorthand Syntax ---------");
//1. Method Shorthand Syntax
let student1 = {
    name: "Rahul",
    age: 21,

    displayDetails() {
        console.log("Student Name:", this.name);
        console.log("Student Age:", this.age);
    }
};

student1.displayDetails();

console.log("*****************************");
console.log("---------   Normal Function Expression ---------");
//2. Normal Function Expression

let student2 = {
    name: "Rahul",

    displayDetails: function() {
        console.log(student2.name);
        console.log(this.name);
    }
};

student2.displayDetails();
console.log("*****************************");
console.log("---------   Arrow Function ---------");
//3. Arrow Function
let student3 = {
    name: "Rahul",

    displayDetails: () => {
        console.log(student3.name);
    }
};

student3.displayDetails();