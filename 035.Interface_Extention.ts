//TypeScript allows one interface to inherit 
// the properties and methods of another interface.

//This is called interface extension.

interface Person {
    name: string;
    age: number;
}
interface Student extends Person {
    course: string;
    marks: number;
}

let student: Student = {
    name: "Rahul",
    age: 21,
    course: "MCA",
    marks: 85
};

console.log(student);


console.log("*****************************");

console.log("--- Extending Multiple Interfaces ----");
//Extending Multiple Interfaces
interface Person {
    name: string;
}

interface Employee {
    employeeId: number;
}

interface Manager extends Person, Employee {
    department: string;
}
let manager: Manager = {
    name: "Amit",
    employeeId: 101,
    department: "IT"
};

console.log(manager);