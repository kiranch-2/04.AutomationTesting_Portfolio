console.log(a);  //undefined

var a = 10;
//// The variable declaration is processed first, but its value (10) is assigned later. Like below program 

//------------------------
var a;

console.log(a);  //undefined

a = 10;
//------------------------
//let a1 = 10;
//console.log(a1);  //ReferenceError: Cannot access 'a' before initialization

let a1 = 10;
//------------------------

//let and const are also hoisted, but they cannot be accessed before their declaration is executed.

//This period is called the Temporal Dead Zone (TDZ).

/*
- Due to hoisting, JavaScript knows about these variables in advance.
- However, they cannot be accessed before their declaration and initialization are executed.
- They can be accessed only after initialization.
*/

//Function Declaration Hoisting\
//Function declarations can be called before their position in the source code.
display();

function display() {
    console.log("Hello JavaScript");
}

//****Function Expression *** and Hoisting
display1();

const display1 = function() {  // ReferenceError: Cannot access 'display1' before initialization
    console.log("Hello");  
};