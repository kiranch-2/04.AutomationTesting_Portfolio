///This program will work on browser on on VSCode
export{};

let students: { name: string; age: number; marks: number }[] = [];

for (let i = 1; i <= 5; i++) {

    let name = prompt("Enter student name:");
    let age = Number(prompt("Enter student age:"));
    let marks = Number(prompt("Enter student marks:"));

    let student = {
        name: name || "",
        age: age,
        marks: marks
    };

    students.push(student);
}

console.log(students);

// Displaying admission details
/*
console.log("----- Student Admission Details -----");

console.log("Student Name:", student.name);
console.log("Student Age:", student.age);
console.log("Student Marks:", student.marks);

console.log("----- All Students -----");

console.log(students);
*/