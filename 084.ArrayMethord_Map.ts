//he map() method creates a new array by 
// applying a function to every element of the original array.

// Arrow Function :callback function executes for every element.
// Each element is multiplied by 2, and the returned values form a new array.

//Important: map() does not modify the original array. It returns a new array.
let numbers: number[] = [10, 20, 30, 40, 50];

let result = numbers.map((num) => {
    return num * 2;
});



//Using Normal Function
let result2 = numbers.map(function(num) {
    return num * 2;
});
console.log(result);
console.log(result2);