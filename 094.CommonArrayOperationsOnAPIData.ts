interface Student {
    id: number;
    name: string;
    marks: number;
}

interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

//Represents an API response containing an array of Student objects.
let response: ApiResponse<Student[]> = {
    success: true,
    message: "Students fetched successfully",
    data: [
        { id: 1, name: "Amit", marks: 50},
        { id: 2, name: "Riya", marks: 90},
        { id: 3, name: "Rahul", marks: 87 }
    ]
};

console.log("--- forEach() – Display Every Record  ----");

response.data.forEach((student) => {
    console.log(student.name);
});

console.log("--- map() – Create a New Array  ----");
//The map() method creates a new array containing the
//  values returned by the callback function.

//Suppose we only want the names of all students.
let names = response.data.map((student) => {
    return student.name;
});
console.log(names)

console.log("--- filter() – Get Records Matching a Condition  ----");
let toppers = response.data.filter((student) => {
    return student.marks > 80;
});

console.log(toppers);

console.log("--- find() – Find One Particular Record  ----");

let result = response.data.find((currentStudent) => {
    return currentStudent.id === 3;
});

console.log(result);