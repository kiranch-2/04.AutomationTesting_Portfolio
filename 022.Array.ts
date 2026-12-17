
//Array is a collection of multiple values stored in a single variable.
// Creating an array of numbers
//Different Ways to Declare Arrays
//1. Using square brackets
let marks: number[] = [75, 80, 85, 90, 95];
// Displaying the array
console.log("Original mark Array is  : " + marks);

//2. Using the Array generic type
let num: Array<number> = [10, 20, 30, 40];
console.log("Original mark Array is (Generic Type)  : " +num);

//*******  Accessing Array Elements ***********
console.log("************  Accessing Array Elements ***************************");
let fruits: string[] = ["Apple", "Banana", "Mango", "Orange"];

// Accessing array elements
console.log("Array Element 1 " +fruits[0]);
console.log("Array Element 2 " +fruits[1]);
console.log("Array Element 3 " +fruits[2]);
console.log("Array Element 4 " +fruits[3]);

//*********  Modifying Array Elements ***********/
console.log("************  Modifying Array Elements ***************************");
let numbers: number[] = [10, 20, 30, 40];

// Changing the second element
numbers[1] = 50;
console.log(numbers);

// ***********  Array Length Property *********/
console.log("************  Array Length Property ***************************");
let fruits1: string[] = ["Apple", "Banana", "Mango"];
console.log("Array Length = "+ fruits1.length);

// ************ Array Operation *********/
console.log("******  1. push(), 2. pop(),3. unshift(), 4. shift() , 5. includes(), 6. indexOf(), 7. slice(), 8. splice()  ***********");

// Adding a new element
//1. push()
console.log();
console.log("******  1. push() ********* ");
let fruits2: string[] = ["Apple", "Banana"];
fruits2.push("Mango");
console.log("Array after Push " + fruits2);

//2. pop()
// The pop() method removes the last element from an array.
console.log();
console.log("******  2. pop() ********* ");
let fruits3: string[] = ["Apple", "Banana", "Mango"];
let element =  fruits3.pop();

console.log("After POP  " +fruits3);
console.log("POPED Element is  : "+ element);

//3. unshift()
//The unshift() method adds an element at the beginning of an array.
console.log();
console.log("******  3. unshift() ********* ");
let myNumbers11: number[] = [20, 30, 40];
console.log("Before using unshift  : " +myNumbers11);
myNumbers11.unshift(10);

console.log("Array After using unshift  : " +myNumbers11);
console.log("******  4. shift() ********* ");

//4. shift()
//The shift() method removes the first element from an array.
console.log();
console.log("******  4. shift() ********* ");
let numbers4: number[] = [10, 20, 30, 40];
console.log("Before using shift()   : " +numbers4);
let num1 = numbers4.shift();
console.log("Array After using unshift  : " +numbers4);
console.log("Shifted number is = "+ num1);

//5. includes()
//The includes() method checks whether a particular element exists in an array.
console.log();
console.log("******  5. includes() ********* ");

let numbers5: number[] = [10, 20, 30, 40];

console.log("20 Exist in Array usinig includes() method " + numbers5.includes(20));
console.log("50 Exist in Array usinig includes() method  " + numbers5.includes(50));


//6. indexOf()
//The indexOf() method returns the index of a particular element.
console.log();
console.log("******  6. indexOf() ********* ");
let fruits4: string[] = ["Apple", "Banana", "Mango"];

console.log("Index of Banana = " + fruits4.indexOf("Banana"));
console.log("Index of Orange = " + fruits4.indexOf("Orange"));

console.log("******  7. slice() ********* ");
//7. slice()
//The slice() method returns a portion of an array without modifying the original array.
let numbers6: number[] = [10, 20, 30, 40, 50];
//- The starting index is 1.
//- The ending index is 4.
//- The element at index 4 is not included.
let result1 = numbers6.slice(1, 4);

console.log("Slised Array is : " + result1);
console.log("Original  Array is : " +numbers6);

console.log("******  8. splice() ********* ");
//8. splice()
//The splice() method can add, remove, or replace elements in an existing array.
console.log();
console.log("************ Splice Remove ************");
let numbers7: number[] = [10, 20, 30, 40, 50];
console.log("Original  Array is : " +numbers7);
// Starting at index 1, remove 2 elements
numbers7.splice(1, 2);
console.log("Spliced Array after removing is : " +numbers7);

console.log();
console.log("************ Splice Add ************");
//Adding an element
// Adding Banana at index 1
// Parameter 1: Start from index 1
// Parameter 2: 0 means no existing element will be deleted
// Parameter 3: "Banana" is the new element to be added

let fruits5: string[] = ["Apple", "Mango"];
console.log("Before Spliced Original Array is : " +fruits5);
// Add Banana at index 1
fruits5.splice(1, 0, "Banana");
console.log("Spliced Array after Adding  is : " +fruits5);

console.log();
console.log("************ Splice Replace One Element ************");
//Replacing an element
// Replacing Banana with Grapes
// Parameter 1: Start from index 1 (Banana)
// Parameter 2: 1 means delete one existing element
// Parameter 3: "Grapes" is the new element to be inserted
let fruits55: string[] = ["Apple", "Banana", "Mango", "Orange"];
console.log("Before Spliced Original Array is : " +fruits55);
// Replacing Banana with Grapes
fruits55.splice(1, 1, "Grapes");
console.log("Spliced Array after Adding  is : " +fruits55);

console.log("************ Splice Replace Two Element ************");
console.log("Before Replacing:", fruits);

// Replacing two elements starting from index 1
// Parameter 1: 1 means start from index 1 (Banana)
// Parameter 2: 2 means delete two elements (Banana and Mango)
// Parameter 3: "Pineapple" and "Papaya" are new elements

fruits.splice(1, 2, "Pineapple", "Papaya");

console.log("After Replacing:", fruits);

//9. join()
//The join() method converts array elements into a single string.
console.log();
console.log("******  9. join() ********* ");
let fruits6: string[] = ["Apple", "Banana", "Mango"];

console.log("After Join it got converted in Single String  " + fruits6.join(", "));
console.log("Original Array is as it ia  : " +fruits6);


//10. forEach()
//The forEach() method executes a function once for each element in an array.
console.log();
console.log("******  10. forEach() ********* ");
console.log("----- 10. forEach() :For Each : Accessing Each element is Array --------");

let numbers8: number[] = [10, 20, 30, 40];
console.log("Original Array : ", numbers8); 

numbers8.forEach(function(value) {
    console.log(value)    
});

console.log("----- For Each : Adding 5 to Each element is Array using Index --------");
console.log();
// Adding 5 to every element
numbers8.forEach(function(value, index) {
    numbers8[index] = value + 5;
    console.log(value ) 
});


console.log();
console.log("----- For Each : Passing array  --------");
// forEach() executes the function for every array element

numbers8.forEach(function(value, index, array) {

    // index: Stores the index (position) of the current element
    console.log("Index:", index);
    // value: Stores the current element's value
    console.log("Value:", value);

    // array: Refers to the complete original array
    console.log("Array:", array);
    console.log("---------------");
});
    console.log();
    console.log("----- For Each : Passing array & getting length of Arry  --------");
  
    // array: Provides access to the complete original array.
    // It is useful when we need information about the entire array,
    // such as its length or other elements, while processing each element.

    numbers8.forEach(function(value, index, array) {

        // index: Position of the current element
        console.log("Index:", index);

        // value: Current element's value
        console.log("Value:", value);

        // array: Complete original array
        console.log("Complete Array:", array);

        // Getting the total number of elements
        console.log("Total Elements:", array.length);
         console.log("---------------");
});


//11. Using map()
//The map() method executes a function for every array
//  element and returns a new array containing the results.
console.log();
console.log("******  10. forEach() ********* ");
let numbers10: number[] = [10, 20, 30, 40, 50];

let result = numbers10.map(function(value) {
    return value + 5;
});

console.log("Original Array:", numbers10);
console.log("New Array using Map:", result);
console.log("---------------");

//12. for Loop
//The for...of loop directly accesses the values of an array.
//We do not need to use an index.
console.log();
console.log("******  12. Using for...of Loop********* ");
let numbers12: number[] = [10, 20, 30, 40, 50];

console.log("Acceaaing each elemant using For Loop");
for (let value of numbers12)
    console.log(value);

console.log("---------------");


//13. Using Traditional for Loop
//The for...of loop directly accesses the values of an array.
//We do not need to use an index.
console.log();
console.log("******  13. Using Traditional for Loop********* ");
let numbers13: number[] = [10, 20, 30, 40, 50];
console.log("Acceaaing each elemant using traditional For Loop");
for (let i = 0; i < numbers13.length; i++)
    console.log(numbers13[i]);
console.log("---------------");
//14. Using Arrou Function in For each


console.log();
console.log("******  14. Using Arrou Function in For each ********* ");
let numbers14: number[] = [10, 20, 30];

console.log("Acceaaing each elemant using Using Arrou Function in For eac");
numbers14.forEach((value) => {
    console.log(value);
});
console.log("---------------");