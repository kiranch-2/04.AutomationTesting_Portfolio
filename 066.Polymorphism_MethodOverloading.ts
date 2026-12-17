/*
Polymorphism is an OOP concept that means "many forms".
It allows the same method name or interface to behave 
differently depending on the object or implementation.
*/
/*
Types of Polymorphism
We commonly discuss two forms:
1. Compile-time Polymorphism
2. Runtime Polymorphism
*/
/*
A. Compile-time Polymorphism
Compile-time polymorphism is commonly associated with method overloading.

Method overloading means defining multiple method signatures with 
the same name but different parameter types or numbers of parameters.
*/
class Calculator {

    add(a: number, b: number): number;

    add(a: string, b: string): string;

    add(a: any, b: any): any {
        return a + b;
    }
}

let calc = new Calculator();

console.log(calc.add(10, 20));

console.log(calc.add("Hello ", "World"));
