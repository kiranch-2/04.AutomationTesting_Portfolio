//A function declaration defines a function using the function keyword.
function greet() {
    console.log("Hello");
}

greet();

//Function With Parameters and Arguments
function add(a, b) {
    console.log(a + b);
}

add(10, 20);
//Return Statement
function add(a, b) {
    return a + b;
}

let result = add(10, 20);

console.log(result);

/******************************************* */
//Function Expression
//A function expression means storing a function inside a variable.
console.log("**********  Function Expression  ***********");
const add1 = function(a, b) {
    return a + b;
};

console.log(add1(10, 20));

//We can also store its returned value:
let result1 = add1(10, 20);

console.log(result1);

console.log("**********  Arrow Functions  ***********");
const add2 = (a, b) => {
    return a + b;
};

console.log(add2(10, 20));
//For a function containing only one return expression, we can write it in a shorter form.

//// If an arrow function contains only one return expression, 
// we can omit the curly braces {} and the return keyword.
const add3 = (a, b) => a + b;

console.log(add3(10, 20));

//However, if an arrow function contains multiple statements, we must use { }. 
// We need to write the return keyword only if we want to return a value.

 //Multiple Statements

const calculate = (a, b) => {
    let sum = a + b;
    let result = sum * 2;
    return result;
};

console.log(calculate(10, 20));

//Arrow Function With One Parameter
//Parentheses are optional when there is only one parameter
const square = n => n * n;

console.log(square(5));

//Arrow Function With No Parameters
//We must use empty parentheses when there are no parameters.
const greet2 = () => {
    console.log("Hello");
};

greet2();
//---------------With out curly brakets -------------
console.log("--------------With out curly brakets -------------");
const greet3 = () => console.log("Hello");

greet3();