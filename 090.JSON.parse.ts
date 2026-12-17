//JSON.parse() converts a valid JSON string into a JavaScript value.
console.log("*****************************");
console.log("--- JSON.parse  ----");
let jsonData = '{"id":101,"name":"Amit","age":21}';
//Converts the JSON string into a JavaScript object.
let student = JSON.parse(jsonData);

console.log(student);
//After conversion, we can access its properties using dot notation.
console.log(student.name);

//If the JSON string contains invalid JSON syntax, JSON.parse() throws an error.
//Therefore, it is good practice to use try/catch when parsing 
// JSON received from external sources
// .
console.log("*****************************");
console.log("--- JSON.parse with try catch ----");
let jsonData1 = '{"id":101,"name":"Amit"}';

try {

    let student = JSON.parse(jsonData1);

    console.log(student);

}
catch (error) {

    console.log("Invalid JSON data");

}