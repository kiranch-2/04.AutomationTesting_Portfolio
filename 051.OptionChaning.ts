/*Optional Chaining checks whether a value exists
 before accessing its next property.
  If the value is null or undefined, 
  it stops and returns undefined instead of throwing an error.
  */

console.log("*****************************");
console.log("--- Without Optional Chaining ----");
 //Without Optional Chaining
 type Employee = {
    name: string;
    address?: {
        city: string;
    };
};

let employee: Employee = {
    name: "Rahul"
};

console.log(employee.address);
// Error: Object is possibly undefined.
// console.log(employee.address.city);
//***************************************
console.log("*****************************");
console.log("--- Using Optional Chaining ----");
//Using Optional Chaining
/*
Before accessing city, Optional Chaining checks whether address is null or undefined.
If the address exists, it accesses the city.
If the address is missing, it returns undefined without throwing a runtime error.
*/
let employee1: Employee = {
    name: "Rahul"
};

console.log(employee1.address?.city);

//*******************************************

//let's provide an address.
let employee2: Employee = {
    name: "Rahul",
    address: {
        city: "Pune"
    }
};

console.log(employee2.address?.city);

//*******************************************
console.log("*****************************");
console.log("--- Optional Chaining with Multiple Levels ----");
//Optional Chaining with Multiple Levels
//Optional Chaining can be used with deeply nested objects.
type Employee11 = {
    name: string;
    address?: {
        city?: string;
        location?: {
            pinCode?: number;
        };
    };
};

let employee11: Employee11 = {
    name: "Anita",
    address: {
        city: "Nagpur",
        location: {
            pinCode: 440001
        }
    }
};

console.log(employee11.address?.city);
console.log(employee11.address?.location?.pinCode);

//*******************************************
console.log("*****************************");
console.log("--- Optional Chaining with Arrays ----");
//Optional Chaining with Arrays
//checks whether the array exists before accessing its first element.
let students: string[] | undefined;

console.log(students?.[0]);

students = ["Rahul", "Priya", "Amit"];

console.log(students?.[0]);

//*******************************************
console.log("*****************************");
console.log("--- Optional Chaining with Function Calls ----");
//Optional Chaining with Function Calls
//When callback is undefined, nothing happens.
//When it contains a function, the function is executed.

type Callback = (() => void) | undefined;

let callback: Callback;

callback?.();

callback = function(): void {
    console.log("Callback executed");
};

callback?.();
