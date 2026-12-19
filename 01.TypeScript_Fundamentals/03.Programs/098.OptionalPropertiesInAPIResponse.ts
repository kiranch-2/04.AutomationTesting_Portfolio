/*
Suppose a Student API returns the following data:
{
    "id": 101,
    "name": "Amit"
}
Another student response may contain additional information:

{
    "id": 102,
    "name": "Riya",
    "phone": "9876543210"
}
Here, the phone property is not available in every response.
*/
//We can define it as an optional property using ?.
interface Student {
    id: number;
    name: string;
    phone?: string;
}

let student1: Student = {
    id: 101,
    name: "Amit"
};

let student2: Student = {
    id: 102,
    name: "Riya",
    phone: "9876543210"
};

console.log(student1);
console.log(student2);