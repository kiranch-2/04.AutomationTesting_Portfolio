/*
Generics become particularly useful when working with API responses.
Different APIs return different types of data.
For example:

Student API returns student information.
Product API returns product information.
Employee API returns employee information.

Instead of creating a separate response structure for every API,
 we can create a generic interface.
*/
/*
interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

Here:

success indicates whether the request was successful.
message contains a response message.
data contains the actual response data.
T represents the type of data returned by the API.
*/
console.log("--- Creating Student API Response  ----");
interface Student {
    id: number;
    name: string;
}

interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}
//Represents an API response containing one Student obje
let studentResponse: ApiResponse<Student> = {
    success: true,
    message: "Student fetched successfully",
    data: {
        id: 101,
        name: "Amit"
    }
};

console.log(studentResponse.data.name);
//
console.log("--- Creating Product API Response  ----");
interface Product {
    id: number;
    name: string;
    price: number;
}

interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

let productResponse: ApiResponse<Product> = {
    success: true,
    message: "Product fetched successfully",
    data: {
        id: 1,
        name: "Laptop",
        price: 50000
    }
};

console.log(productResponse.data.name);
console.log(productResponse.data.price);