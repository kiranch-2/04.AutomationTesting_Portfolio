class Student {
    name: string;
    age: number;
    rollNo: number;

    constructor(name: string, age: number, rollNo: number) {
        this.name = name;
        this.age = age;
        this.rollNo = rollNo;
    }

    displayDetails(): void {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
        console.log("Roll No:", this.rollNo);
    }
}

let student1 = new Student("Rahul", 20, 101);

let student2 = new Student("Priya", 21, 102);

student1.displayDetails();

student2.displayDetails();