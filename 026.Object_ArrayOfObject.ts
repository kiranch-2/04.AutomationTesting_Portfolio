export{};
// Creating an object for each student
let students = [
    {
        name: "Amit",
        age: 20,
        marks: 85
    },
    {
        name: "Ravi",
        age: 21,
        marks: 90
    },
    {
        name: "Neha",
        age: 19,
        marks: 92
    }
];

// Displaying student information
console.log("---------------");
console.log("******  Displaying student information ********* ");
console.log(students);

console.log(students[0]);       // First student's complete object
console.log(students[0].name);  // Amit
console.log(students[1].name);  // Ravi
console.log(students[2].marks); // 92

//Adding a New Student
console.log("---------------");
console.log("******  Adding a New Student ********* ");

students.push({
    name: "Priya",
    age: 20,
    marks: 88
});

console.log(students);

//Iterating Through All Students
console.log("---------------");
console.log("******  Iterating Through All Students ********* ");
students.forEach(function(student) {
    console.log("Name:", student.name);
    console.log("Age:", student.age);
    console.log("Marks:", student.marks);
});