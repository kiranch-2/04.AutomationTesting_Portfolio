

/*
Four Main Pillars of OOP
There are four fundamental concepts in Object-Oriented Programming:
1. Encapsulation
2. Abstraction
3. Inheritance
4. Polymorphism
*/
//Class : A class is a blueprint or template used to create objects.
class Student {
    name: string;
    age: number;
    rollNo: number;

    displayDetails(): void {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
        console.log("Roll No:", this.rollNo);
    }
}

let student1 = new Student();

student1.name = "Rahul";
student1.age = 20;
student1.rollNo = 101;

student1.displayDetails();

let student2 = new Student();

student2.name = "Priya";
student2.age = 21;
student2.rollNo = 102;

student2.displayDetails();