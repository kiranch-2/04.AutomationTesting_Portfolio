//Sometimes, nested properties may not exist.

interface Address {
    city: string;
    state: string;
    pincode: number;
}

interface Student {
    id: number;
    name: string;
    address?: Address;
}

// Creating an array of students
let students: Student[] = [
    {
        id: 101,
        name: "Rahul",
        address: {
            city: "Pune",
            state: "Maharashtra",
            pincode: 411001
        }
    },
    {
        id: 102,
        name: "Priya",
        address: {
            city: "Nagpur",
            state: "Maharashtra",
            pincode: 440001
        }
    },
    {
        id: 103,
        name: "Amit"
    }
];

// Displaying student information
students.forEach((student) => {

    console.log("Student ID:", student.id);
    console.log("Student Name:", student.name);

    console.log("City:", student.address?.city);
    console.log("State:", student.address?.state);
    console.log("Pincode:", student.address?.pincode);

    console.log("----------------------");

});
