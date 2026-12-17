//This is Type Narrowing using typeof.
//The typeof operator is used to check the type of primitive values.

function displayValue(value: string | number): void {

    if (typeof value === "string") {
        console.log("String Value:", value.toUpperCase());
    }
    else {
        console.log("Number Value:", value * 2);
    }
}

displayValue("typescript");
displayValue(25);

//Type Narrowing Using instanceof
//The instanceof operator is used to check whether
//  an object belongs to a particular class or its inheritance chain.

class Car {
    start(): void {
        console.log("Car is starting");
    }
}

class Bike {
    ride(): void {
        console.log("Bike is running");
    }
}

function startVehicle(vehicle: Car | Bike): void {

    if (vehicle instanceof Car) {
        vehicle.start();
    }
    else {
        vehicle.ride();
    }
}

let myCar = new Car();
let myBike = new Bike();

startVehicle(myCar);
startVehicle(myBike);

//Type Narrowing Using Equality Checks
//We can also narrow types by comparing values
type Status = "success" | "failed" | "pending";

function displayStatus(status: Status): void {

    if (status === "success") {
        console.log("Operation completed successfully.");
    }
    else if (status === "failed") {
        console.log("Operation failed.");
    }
    else {
        console.log("Operation is still pending.");
    }
}


displayStatus("success");
displayStatus("failed");
displayStatus("pending");


//Type Narrowing Using the in Operator

//The in operator checks whether a particular property exists in an object.

//This is useful when a variable can contain objects with different structures.

type Admin = {
    name: string;
    permissions: string[];
};

type Customer = {
    name: string;
    purchaseCount: number;
};

function displayUser(user: Admin | Customer): void {

    if ("permissions" in user) {
        console.log("Admin Name:", user.name);
        console.log("Permissions:", user.permissions);
    }
    else {
        console.log("Customer Name:", user.name);
        console.log("Purchase Count:", user.purchaseCount);
    }
}

let admin: Admin = {
    name: "Rahul",
    permissions: ["Read", "Write", "Delete"]
};

let customer: Customer = {
    name: "Priya",
    purchaseCount: 15
};

displayUser(admin);
displayUser(customer);

//Type Narrowing Using Truthiness Checks
//We can also narrow types using conditions that check whether a value is truthy or falsy.
function displayMessage(message: string | null): void {

    if (message) {
        console.log(message.toUpperCase());
    }
    else {
        console.log("No message available");
    }
}

displayMessage("Welcome");
displayMessage(null);