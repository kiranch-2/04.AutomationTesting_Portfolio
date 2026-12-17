//An interface can also define array properties.

interface Student {
    name: string;
    marks: number[];
}
let student: Student = {
    name: "Rahul",
    marks: [80, 85, 90]
};

console.log(student.marks);

//We can also use an interface to define an array of objects.
console.log("*****************************");
console.log("--- use an interface to define an array of objects ----");
interface Student {
    name: string;
    age: number;
}

let students: Student[] = [
    {
        name: "Rahul",
        age: 21
    },
    {
        name: "Priya",
        age: 22
    }
];

console.log(students);