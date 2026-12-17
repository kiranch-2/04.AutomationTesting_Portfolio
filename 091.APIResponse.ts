
//An API response is the data returned by a server after receiving a request.
interface Student {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
}

let student: Student = {
    id: 101,
    name: "Amit",
    email: "amit@gmail.com",
    isActive: true
};

console.log(student);

//***************************** */
console.log("*****************************");
console.log("--- API Response Containing an Array of Objects  ----");
interface Student {
    id: number;
    name: string;
    email: string;
}

let students: Student[] = [
    {
        id: 1,
        name: "Amit",
        email: "amit@gmail.com"
    },
    {
        id: 2,
        name: "Riya",
        email: "riya@gmail.com"
    },
    {
        id: 3,
        name: "Rahul",
        email: "rahul@gmail.com"
    }
];

console.log(students);

console.log("--- Accessing Individual Records  ----");
console.log(students[0]);
console.log(students[1]);
console.log(students[2]);

console.log("--- Accessing Individual Properties  ----");
console.log(students[0].name);
console.log(students[1].email);
console.log(students[2].id);

console.log("--- Displaying All Records Using forEach()  ----");
students.forEach((student) => {
    console.log(student.name);
});

//When we receive the API response, we assign the complete array to this variable.
//response.json() reads the response body and converts JSON into JavaScript data.

console.log("--- Creating a Generic API Response Interface  ----");
