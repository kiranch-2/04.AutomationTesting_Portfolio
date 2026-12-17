
//Runtime Polymorphism
//Runtime polymorphism is commonly achieved through method overriding.
class Animal {

    makeSound(): void {
        console.log("Animal makes a sound");
    }
}

class Dog extends Animal {

    override makeSound(): void {
        console.log("Dog barks");
    }
}

class Cat extends Animal {

    override makeSound(): void {
        console.log("Cat meows");
    }
}
//This means we are creating a Dog object 
// and storing its reference in a variable whose declared type is Animal.
let animal1: Animal = new Dog();
animal1.makeSound();
animal1 =  new Cat();
//let animal2: Animal = new Cat();

animal1.makeSound();