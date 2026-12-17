/*
The public modifier allows a property or method to be accessed from anywhere.

It can be accessed:
- Inside the same class.
- Outside the class using an object.
- Inside child classes.
In TypeScript, members are public by default if we don't specify an access modifier.

*/

class Student {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }

    public displayName(): void {
        console.log("Student Name:", this.name);
    }
}

let student1 = new Student("Rahul");

console.log(student1.name);

student1.displayName();