/*
Interfaces can also be implemented by classes.

A class provides the actual implementation of properties and methods, while an interface defines the required structure.

We use the implements keyword.
*/
/*
Important Difference Between extends and implements
- extends is used when an interface extends another interface or a class extends another class.
- implements is used when a class promises to follow an interface's structure.
*/

interface Person {
    name: string;
    age: number;

    displayDetails(): void;
}

class Student implements Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    displayDetails() {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
    }
}

let student = new Student("Rahul", 21);

student.displayDetails();