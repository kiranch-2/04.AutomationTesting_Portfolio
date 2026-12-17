/*
What is an Interface?
An interface defines the structure or contract that a class must follow.

It specifies which properties and methods a class should contain.

However, an interface does not provide the actual implementation of methods.

The class implementing the interface must provide the required implementation.

In TypeScript, we use the implements keyword to implement an interface in a class.
*/
interface Student {
    //Any class implementing this interface must
    //  provide these properties with compatible types.
    name: string;
    age: number;
    //The implementing class must provide this method.
    displayDetails(): void;
}

class CollegeStudent implements Student {

    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    displayDetails(): void {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
    }
}

let student1 = new CollegeStudent("Rahul", 21);

student1.displayDetails();