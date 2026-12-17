/*
An Intersection Type combines multiple types into one type.

We use the ampersand (&) symbol to create an Intersection Type.

In simple words:

Intersection means AND. A value must satisfy all the combined type requirements.
*/
console.log("*****************************");
console.log("--- Intersection Types  ----");
interface Person {
    name: string;
    age: number;
}

interface Employee {
    employeeId: number;
    department: string;
}

type EmployeeDetails = Person & Employee;

let employee1: EmployeeDetails = {
    name: "Anita",
    age: 30,
    employeeId: 101,
    department: "Testing"
};

console.log(employee1);


console.log("*****************************");
console.log("--- Intersection Types with Multiple Interfaces ----");
//Intersection Types with Multiple Interfaces
interface Person {
    name: string;
    age: number;
}

interface Employee1 {
    employeeId: number;
    salary: number;
}

interface Department {
    departmentName: string;
}

type CompleteEmployee = Person & Employee1 & Department;

let employee: CompleteEmployee = {
    name: "Rahul",
    age: 28,
    employeeId: 101,
    salary: 60000,
    departmentName: "Development"
};

console.log(employee);