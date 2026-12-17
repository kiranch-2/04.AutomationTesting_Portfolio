console.log("----- FOR...OF LOOP -----");
//The for...of loop is used to iterate
// over the values of iterable objects such as arrays and strings.

let fruits: string[] = ["Apple", "Banana", "Mango", "Orange"];

// Access each fruit from the array
for (let fruit of fruits) {
    console.log(fruit);
}

console.log("----- STRING ITERATION -----");

let name: string = "HELLO";

// Access each character of the string
for (let character of name) {
    console.log(character);
}