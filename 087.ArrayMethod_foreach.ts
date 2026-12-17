//forEach() returns undefined. It does not create a new array
//The forEach() method executes a callback function for every element in an array
let numbers: number[] = [10, 20, 30, 40];

numbers.forEach((num) => {
    console.log(num);
});

let students: string[] = ["Amit", "Riya", "Rahul"];

students.forEach((name) => {
    console.log("Student:", name);
});