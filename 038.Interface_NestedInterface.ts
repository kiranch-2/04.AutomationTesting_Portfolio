/*
An object can contain another object as one of its properties.

Such objects are called nested objects.

For example, a student may have an address containing city and state.
*/

interface Address {
    city: string;
    state: string;
}

interface Student {
    name: string;
    age: number;
    address: Address;
}
let student: Student = {
    name: "Rahul",
    age: 21,

    address: {
        city: "Nagpur",
        state: "Maharashtra"
    }
};

console.log(student.name);
console.log(student.address.city);
console.log(student.address.state);