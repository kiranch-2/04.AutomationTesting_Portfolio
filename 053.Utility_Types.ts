/*
Utility Types allow us to create modified versions
 of existing types without manually writing the entire structure again.
*/
//Partial
//The Partial Utility Type makes all properties of an existing type optional.
interface Employee {
    id: number;
    name: string;
    age: number;
    department: string;
}

let employeeUpdate: Partial<Employee> = {
    department: "Testing"
};

console.log(employeeUpdate);


//*******************************************
console.log("*****************************");
console.log("--- Required Utility Type ----");
//Required
/*
The Required Utility Type does the opposite of Partial.
It makes all optional properties of an existing type compulsory.
*/
interface Employee1 {
    id: number;
    name: string;
    email?: string;
    phone?: string;
}

let employee1: Required<Employee1> = {
    id: 101,
    name: "Rahul",
    email: "rahul@gmail.com",
    phone: "9876543210"
};

console.log(employee1);
//*******************************************
console.log("*****************************");
console.log("--- Readonly Utility Type ----");

//Readonly
/*
The Readonly Utility Type makes all properties of an existing type read-only.
It means that after creating an object, we cannot reassign its properties.
*/
interface Employee2 {
    id: number;
    name: string;
    department: string;
}

let employee2: Readonly<Employee2> = {
    id: 101,
    name: "Anita",
    department: "Testing"
};

console.log(employee2);

// Error: Cannot assign to readonly property.
// employee1.name = "Priya";
//*******************************************
console.log("*****************************");
console.log("--- Pick Utility Type ----");
//Pick
/*
The Pick Utility Type allows us to create a new type 
by selecting only specific properties from an existing type.
*/
interface Employee3 {
    id: number;
    name: string;
    age: number;
    department: string;
    salary: number;
}

let employeeInfo: Pick<Employee3, "id" | "name"> = {
    id: 101,
    name: "Anita"
};

console.log(employeeInfo);

//*******************************************
console.log("*****************************");
console.log("--- Omit Utility Type ----");
//Omit
/*
The Omit Utility Type is the opposite of Pick.
It creates a new type by excluding specified properties from an existing type.
*/
interface Employee4 {
    id: number;
    name: string;
    age: number;
    department: string;
    salary: number;
}

let employeeInfo1: Omit<Employee4, "salary" | "age"> = {
    id: 101,
    name: "Rahul",
    department: "Testing"
};

console.log(employeeInfo1);
//*******************************************
console.log("*****************************");
console.log("--- Record Utility Type ----");
//Record
//Record defines the types of keys and the types of values that an object can contain.
type StudentName = "Rahul" | "Priya" | "Amit";
/*
This means:
- The object must contain the specified student names as keys.
- Every corresponding value must be a number.
*/
let studentMarks: Record<StudentName, number> = {
    Rahul: 85,
    Priya: 92,
    Amit: 78
};

console.log(studentMarks);
//*******************************************
console.log("*****************************");
console.log("--- Exclude Utility Type ----");
//Exclude
//The Exclude Utility Type removes specified members from a Union Type.
//It works with union members rather than selecting object properties.

type Status = "pending" | "success" | "failed" | "cancelled";

type ActiveStatus = Exclude<Status, "cancelled">;

let currentStatus: ActiveStatus = "success";

console.log(currentStatus);
//assigning "cancelled" to currentStatus would produce an error.

//*******************************************
console.log("*****************************");
console.log("--- Extract Utility Type ----");
//Extract
//The Extract Utility Type selects only those
//  members of a Union Type that are assignable to another specified type.
type Status1 = "pending" | "success" | "failed" | "cancelled";

type CompletedStatus = Extract<Status1, "success" | "failed">;

let currentStatus1: CompletedStatus = "success";

console.log(currentStatus1);

//*******************************************
console.log("*****************************");
console.log("--- ReturnType Utility Type ----");
//ReturnType
/*
The ReturnType Utility Type extracts the return type of a function.

This is useful when we want to reuse 
the return type of an existing function without writing it again.
*/
function getStudent() {
    return {
        id: 101,
        name: "Rahul",
        age: 22
    };
}

type Student = ReturnType<typeof getStudent>;

let student1: Student = {
    id: 102,
    name: "Priya",
    age: 21
};

console.log(student1);

//*******************************************
console.log("*****************************");
console.log("--- Parameters Utility Type ----");
//Parameters
//It extracts the parameter types of a function and returns them as a tuple.
function createUser(name: string, age: number, isActive: boolean): void {
    console.log(name, age, isActive);
}

type UserParameters = Parameters<typeof createUser>;

let user: UserParameters = ["Rahul", 25, true];

createUser(...user);