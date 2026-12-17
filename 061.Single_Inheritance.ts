/*
Inheritance is the process of creating new call call derived class
 from the  existing class called base class. Derive call inherit property and method of base class
 */
class Employee {
    name: string;
    salary: number;

    constructor(name: string, salary: number) {
        this.name = name;
        this.salary = salary;
    }

    displayDetails(): void {
        console.log("Name:", this.name);
        console.log("Salary:", this.salary);
    }
}

class Manager extends Employee {
    department: string;

    constructor(name: string, salary: number, department: string) {
        //The super() keyword is used to call the constructor of the parent class.
        super(name, salary);
        this.department = department;
    }

    displayDepartment(): void {
        console.log("Department:", this.department);
    }
}

let manager1 = new Manager("Rahul", 60000, "IT");

manager1.displayDetails();
manager1.displayDepartment();
