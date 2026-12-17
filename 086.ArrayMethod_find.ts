let numbers: number[] = [10, 20, 30, 40, 50];
//The method stops searching after finding the first matching element
let result = numbers.find((num) => {
    return num > 25;
});

console.log(result);

//*********************************

interface Student {
    id: number;
    name: string;
}

let students: Student[] = [
    { id: 1, name: "Amit" },
    { id: 2, name: "Riya" },
    { id: 3, name: "Rahul" }
];

let result2 = students.find((student) => {
    return student.id === 2;
});

console.log(result2);