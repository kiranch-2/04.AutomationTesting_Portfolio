//An Enum provides meaningful names to a set of related values, 
// making code easier to read and maintain

//An Enum is a TypeScript feature that allows us to define a group of named constants


console.log("*****************************");
console.log("--- Numeric Enums ----");
//Numeric Enums
enum Direction {
    North,
    South,
    East,
    West
}

console.log(Direction.North);
console.log(Direction.South);
console.log(Direction.East);
console.log(Direction.West);


console.log("*****************************");
console.log("--- Assigning Custom Numeric Values ----");
//Assigning Custom Numeric Values
enum StatusCode {
    Success = 200,
    NotFound = 404,
    ServerError = 500
}

console.log("Success:", StatusCode.Success);
console.log("Not Found:", StatusCode.NotFound);
console.log("Server Error:", StatusCode.ServerError);


console.log("*****************************");
console.log("--- Assigning automatically incremented values ----");
//We can also mix explicitly assigned values with automatically incremented values.
enum Level {
    Low = 1,
    Medium,
    High
}

console.log(Level.Low);
console.log(Level.Medium);
console.log(Level.High);

console.log("*****************************");
console.log("--- String Enums ----");
//String Enums
enum OrderStatus {
    Pending = "PENDING",
    Processing = "PROCESSING",
    Shipped = "SHIPPED",
    Delivered = "DELIVERED",
    Cancelled = "CANCELLED"
}

let order1: OrderStatus = OrderStatus.Pending;
let order2: OrderStatus = OrderStatus.Delivered;

console.log("Order 1:", order1);
console.log("Order 2:", order2);

console.log("*****************************");
console.log("--- Enumwith Switch case ----");
enum OrderStatus1 {
    Pending,
    Processing,
    Shipped,
    Delivered,
    Cancelled
}

let currentStatus: OrderStatus1 = OrderStatus1.Pending;

switch (currentStatus) {

    case OrderStatus1.Pending:
        console.log("Your order is pending.");
        break;

    case OrderStatus1.Processing:
        console.log("Your order is being processed.");
        break;

    case OrderStatus1.Shipped:
        console.log("Your order has been shipped.");
        break;

    case OrderStatus1.Delivered:
        console.log("Your order has been delivered.");
        break;

    case OrderStatus1.Cancelled:
        console.log("Your order has been cancelled.");
        break;

    default:
        console.log("Unknown order status.");
}
console.log("*****************************");
console.log("--- Heterogeneous Enums  ----");
//Heterogeneous Enums
enum UserDetails {
    Id = 101,
    Name = "Rahul",
    Active = 1
}

console.log(UserDetails.Id);
console.log(UserDetails.Name);
console.log(UserDetails.Active);