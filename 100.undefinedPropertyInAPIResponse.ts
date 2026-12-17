
//When we access an optional property that is not present, 
// JavaScript returns undefined.
//null generally represents an intentionally empty value.
//undefined generally indicates that a value has not been assigned or a property is missing.
interface Student {
    id: number;
    name: string;
    phone?: string;
}
let student: Student = {
    id: 101,
    name: "Amit"
};

console.log(student.phone);