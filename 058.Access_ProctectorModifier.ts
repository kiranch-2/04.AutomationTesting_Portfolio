/*
The protected modifier allows a property or method to be accessed:
- Inside the same class.
- Inside child classes.
It cannot be accessed directly from outside the class using an object.
// Protected member become privete member of child class
*/

class Employee {
    protected salary: number;

    constructor(salary: number) {
        this.salary = salary;
    }
}

class Manager extends Employee {

    displaySalary(): void {
        console.log("Salary:", this.salary);
    }
}

let manager1 = new Manager(50000);

manager1.displaySalary();

// console.log(manager1.salary);