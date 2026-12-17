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

class Cat extends Animal {
    meow(): void {
        console.log("Cat is meowing");
    }
}

let dog1 = new Dog();
let cat1 = new Cat();

dog1.eat();
dog1.bark();

cat1.eat();
cat1.meow();