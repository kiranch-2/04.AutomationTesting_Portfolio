const person = {
    name: "Kiran",

    greet: function() {
        //The Arrow Function takes this from its surrounding scope, which is the greet function.
        const sayHello = () => {
            console.log(this.name);
        };

        sayHello();
    }
};

person.greet();

//----------------------------------
//// An arrow function defined as a class field captures 
// `this` from the particular instance in which it is created.
class Person {
    constructor(name) {
        this.name = name;
    }

    greet = () => {
        console.log(this.name);
    }
}

const person1 = new Person("Kiran");

person1.greet();



//----------------------------------
//Here this will not work in Arrow function
//// An arrow function defined as a class field captures
//  `this` from the particular instance in which it is created.
let student = {
    name: "Rahul",

    displayDetails: () => {
        console.log(student.name);
        console.log(this.name);
    }
};

student.displayDetails();