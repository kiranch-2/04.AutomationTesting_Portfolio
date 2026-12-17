export{};
//An Interface defines the structure of an object.
//It tells us which properties an object should contain 
// and what types those properties should have.
interface Employee {
    id: number;
    name: string;
    department: string;
}

let emp1: Employee = {
    id: 101,
    name: "Amit",
    department: "Testing"
};

console.log(emp1.id);
console.log(emp1.name);
console.log(emp1.department);

console.log("*****************************");
console.log("---------   Optional Properties ---------");
//Optional Properties
//Sometimes, an object may contain a property that is not compulsory.
//We can use the ? symbol to define an optional property.
interface Employee {
    id: number;
    name: string;
    email?: string;
}

let emp2: Employee = {
    id: 101,
    name: "Amit"
};

let emp3: Employee = {
    id: 102,
    name: "Neha",
    email: "neha@gmail.com"
};

console.log(emp2);
console.log(emp3);

console.log("*****************************");
console.log("---------   Readonly Properties ---------");
//Readonly Properties
//The readonly keyword prevents us from changing a property 
// after the object has been initialized.

//The readonly keyword prevents us from changing a property 
// after the object has been initialized.
interface Product {
    readonly productId: number;
    name: string;
}

let product1: Product = {
    productId: 501,
    name: "Laptop"
};

product1.name = "Desktop"; 

console.log(product1.name);

// product1.productId = 502; // Error

//Interface with a Function
console.log("*****************************");
console.log("---------   Interface with a Function ---------");
console.log("---  Method Shorthand Syntax ----");
interface Student {
    name: string;
    age: number;

    displayDetails(): void;
}

let student: Student = {
    name: "Rahul",
    age: 21,
//The actual method implementation is provided inside the object
    displayDetails() {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
    }
};

student.displayDetails();

//Normal function expression:
console.log("---  Normal function expression: ----");
let student2: Student = {
    name: "Rahul",
    age: 21,

    displayDetails: function() {
        console.log(this.name);
    }
};
student2.displayDetails();


//Normal function expression:
console.log("---  Arrow function expression: ----");
let student3: Student = {
    name: "Rahul",
    age: 21,

    displayDetails: () =>{
        console.log(student3.name);
    }
};
student3.displayDetails();

//Method Signature vs Function Type Property
console.log("*****************************");
console.log("---------   Method Signature vs Function Type Property ---------");
console.log("---   Method Signature ----");
interface Calculator {
    add(a: number, b: number): number;
}
let calc: Calculator = {
    add(a, b) {
        return a + b;
    }
};

console.log(calc.add(10, 20));

/*
let calc: Calculator = {
    add: function(a, b) {
        return a + b;
    }
};

console.log(calc.add(10, 20));
*/
console.log("*****************************");
console.log("*****************************");
console.log("---   Function Type Property ----");
console.log("---   Function Type Property:  Arrow  Function Expression ----");
interface Calculator {
    add: (a: number, b: number) => number;
    //add is a property whose value must be a function
    //This arrow notation describes the function type. 
    // It does not mean that the implementation must use arrow function syntax.
}

let calc2: Calculator = {
    add: (a, b) => {
        return a + b;
    }
};

console.log(calc2.add(10, 20));

//Implementation Using Normal Function Expression
console.log("---   Function Type Property:  Normal Function Expression ----");
interface Calculator {
    add: (a: number, b: number) => number;
}

let calc3: Calculator = {
    add: function(a, b) {
        return a + b;
    }
};

console.log(calc3.add(10, 20));

//Implementation Using a Separate Function
//We can also define the function separately and assign it to the property.

console.log("*****************************");
console.log("---   Function Type Property ----");
console.log("---   Function Type Property:  Using a Separate Function ----");

interface Calculator {
    add: (a: number, b: number) => number;
}

let addition = (a: number, b: number) => {
    return a + b;
};

let calc4: Calculator = {
    add: addition
};

console.log(calc4.add(10, 20));

console.log("---   Method signature  ----");
console.log("---   Method signature :  Using a Separate Function ----");
interface Calculator {
    add1(a: number, b: number): number;
}

let addition1 = (a: number, b: number) => {
    return a + b;
};

let calc5: Calculator = {
    add: addition
};

console.log(calc5.add(15, 25));

//Therefore, both Method Signature and Function Type Property 
// can work with separately defined functions.

console.log("*****************************");
console.log("---   Optional Methods  ----");
//Optional Methods and Optional Function Type Properties
interface Calculator {
    add(a: number, b: number): number;
    subtract?(a: number, b: number): number;
}

let calc6: Calculator = {
    add(a, b) {
        return a + b;
    },

    subtract(a, b) {
        return a - b;
    }
};
console.log(calc6.add(1,2));
let calc7: Calculator = {
    add(a, b) {
        return a + b;
    }
};
console.log(calc7.add(2,2));

//Both objects are valid.
//The subtract method is optional because we used ?.

console.log("*****************************");
console.log("---  Optional Function Type Properties ----");
//Optional Function Type Property
interface Calculator {
    add: (a: number, b: number) => number;
    subtract?: (a: number, b: number) => number;
}

let calc8: Calculator = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b

    
};
console.log(calc8.add(12,12));

let calc9: Calculator = {
    add: (a, b) => a + b
};
console.log("---  Calling an optional method ----");
console.log(calc8.subtract?.(12,12));
console.log(calc9.subtract?.(12,2));