/*
JavaScript has three commonly discussed types of scope:
1. Global Scope
2. Function Scope
3. Block Scope
*/
//Global Scope
//A variable declared outside functions and blocks can be accessed from different parts of the program.
let name = "Kiran";

function display() {
    console.log(name);
}

display();

console.log(name);

//Function Scope

function display() {

    let name = "Kiran";

    console.log(name);

}

display();

console.log(name);

//Block Scope
{
    let name = "Kiran";

    console.log(name);
}

console.log(name);

//Can a Function Inside a Block Access the Block Variable?
{
    let name = "Kiran";

    function display() {
        console.log(name);
    }

    display();

    console.log(name);
}