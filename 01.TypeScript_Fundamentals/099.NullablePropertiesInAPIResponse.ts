/*
Sometimes, a property is present in the API response but its value is null.
For example:
{
    "id": 101,
    "name": "Amit",
    "email": null
}
*/
interface Student {
    id: number;
    name: string;
    email: string | null;
}
//This means that email can contain either a string or null.
let student1: Student = {
    id: 101,
    name: "Amit",
    email: null
};

let student2: Student = {
    id: 102,
    name: "Riya",
    email: "riya@gmail.com"
};

console.log(student1.email);
console.log(student2.email);