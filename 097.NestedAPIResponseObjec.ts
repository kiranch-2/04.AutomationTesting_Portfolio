interface Address {
    city: string;
    country: string;
}
interface Student {
    id: number;
    name: string;
    address: Address;
    skills: string[];
}

let student: Student = {

    id: 101,
    name: "Amit",

    address: {
        city: "Pune",
        country: "India"
    },

    skills: [
        "JavaScript",
        "TypeScript",
        "Python"
    ]

};

console.log(student.name);

console.log(student.address.city);

console.log(student.address.country);

console.log(student.skills[0]);

console.log(student.skills[1]);
//---------------------------------------
console.log("*****************************");
console.log("--- Example 2 Nested Response ----");
interface Course {
    courseId: number;
    courseName: string;
}

interface Student1 {
    id: number;
    name: string;
    courses: Course[];
}

// Creating a student object
let student1: Student1 = {
    id: 101,
    name: "Rahul",

    courses: [
        {
            courseId: 1,
            courseName: "TypeScript"
        },
        {
            courseId: 2,
            courseName: "Python"
        },
        {
            courseId: 3,
            courseName: "Java"
        }
    ]
    };
console.log(student1.courses[0].courseName);
console.log(student1.courses[1].courseName);