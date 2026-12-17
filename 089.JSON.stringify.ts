//The JSON.stringify() method converts a JavaScript object into a JSON string.
let student = {
    id: 101,
    name: "Amit",
    age: 21
};

let jsonData = JSON.stringify(student);

console.log(jsonData);

console.log(typeof jsonData);