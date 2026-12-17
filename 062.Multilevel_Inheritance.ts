//In multilevel inheritance, a class inherits from another child class, forming a chain
class Animal {
    eat(): void {
        console.log("Animal is eating");
    }
}

class Dog extends Animal {
    bark(): void {
        console.log("Dog is barking");
    }
}

class Puppy extends Dog {
    weep(): void {
        console.log("Puppy is weeping");
    }
}

let puppy1 = new Puppy();

puppy1.eat();
puppy1.bark();
puppy1.weep();