//The filter() method creates a new array containing only those 
// elements that satisfy a specified condition.
//Only the elements satisfying the condition are included in the new array
let numbers: number[] = [10, 15, 20, 25, 30, 35];
//The condition is checked for every element.
let result = numbers.filter((num) => {
    return num > 20;
});

console.log(result);