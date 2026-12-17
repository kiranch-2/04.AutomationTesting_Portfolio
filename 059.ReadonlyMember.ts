/*
The readonly modifier makes a property read-only.

Once a readonly property is initialized, we cannot change its value later.

It can be initialized:
- At the time of declaration.
- Inside the constructor.

*/
class Employee {
    readonly employeeId: number;
    name: string;

    constructor(employeeId: number, name: string) {
        this.employeeId = employeeId;
        this.name = name;
    }

    displayDetails(): void {
        console.log("Employee ID:", this.employeeId);
        console.log("Name:", this.name);
    }
}

let emp1 = new Employee(101, "Rahul");

emp1.displayDetails();

emp1.name = "Amit";

// emp1.employeeId = 102;