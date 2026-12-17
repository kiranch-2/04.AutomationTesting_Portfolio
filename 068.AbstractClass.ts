/*
What is an Abstract Class?
An abstract class is a class that cannot be instantiated directly.

It is designed to be used as a base class for other classes.

An abstract class can contain:
1. Abstract methods.
2. Normal methods.
3. Properties.
4. Constructors.
5. Static members.
6. Access modifiers.
*/

/*
What is an Abstract Method?
An abstract method is a method that has only a declaration and does not contain an implementation.

The child class must provide its implementation unless the child class is also abstract.
*/

/*
When Should We Use Abstract Classes?
Use abstract classes when:
- Multiple child classes share common properties or methods.
- You want to define a common structure.
- You want child classes to implement certain required methods.
- You want to provide some common functionality while leaving other functionality to child classes.
*/

//Shape is an abstract class.We cannot create its object directly
abstract class Shape {
    //This method only defines the requirement.
    // It does not provide the actual area calculation
    abstract calculateArea(): number;

    //An abstract class can also contain normal methods with their implementation.
    //Both child classes can use this method without rewriting it.
    displayMessage(): void {
        console.log("Calculating Area...");
    }
}
//Circle and Rectangle both inherit Shape.
// Therefore, both classes implement calculateArea().
class Circle extends Shape {

    radius: number;

    constructor(radius: number) {
        super();
        this.radius = radius;
    }

    calculateArea(): number {
        return 3.14 * this.radius * this.radius;
    }
}

class Rectangle extends Shape {

    length: number;
    width: number;

    constructor(length: number, width: number) {
        super();
        this.length = length;
        this.width = width;
    }

    calculateArea(): number {
        return this.length * this.width;
    }
}

let circle1 = new Circle(5);

circle1.displayMessage();

console.log("Circle Area:", circle1.calculateArea());

let rectangle1 = new Rectangle(10, 5);

rectangle1.displayMessage();

console.log("Rectangle Area:", rectangle1.calculateArea());