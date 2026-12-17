/*
The static keyword is used to create properties and methods that belong to the class itself rather than individual objects.

Normally, we access properties and methods through objects.

But static members can be accessed directly using the class name.
*/
class Employee {
    static companyName: string = "Tech Solutions";

    name: string;

    constructor(name: string) {
        this.name = name;
    }

    displayDetails(): void {
        console.log("Employee Name:", this.name);
        console.log("Company:", Employee.companyName);
    }

    static displayCompany(): void {
        console.log("Company Name:", Employee.companyName);
    }
}

let emp1 = new Employee("Rahul");

emp1.displayDetails();

Employee.displayCompany();