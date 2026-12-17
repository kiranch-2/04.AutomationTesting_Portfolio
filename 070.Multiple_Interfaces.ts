interface Person {
    name: string;
    age: number;
}

interface EmployeeDetails {
    employeeId: number;

    displayEmployee(): void;
}

class Employee implements Person, EmployeeDetails {

    name: string;
    age: number;
    employeeId: number;

    constructor(name: string, age: number, employeeId: number) {
        this.name = name;
        this.age = age;
        this.employeeId = employeeId;
    }

    displayEmployee(): void {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
        console.log("Employee ID:", this.employeeId);
    }
}

let emp1 = new Employee("Rahul", 30, 101);

emp1.displayEmployee();