function displayNumber(value: number): void {
    console.log(value);
}

displayNumber(100);

function displayString(value: string): void {
    console.log(value);
}

displayString("Hello TypeScript");
// ---- Generic --------
//*******************************************
console.log("*****************************");
console.log("--- Generic  ----");

function displayValue<T>(value: T): void {
    console.log(value);
}

displayValue<number>(100);
displayValue<string>("Hello TypeScript");
displayValue<boolean>(true);
console.log("*****************************");
console.log("--- Generic Function with Return Type  ----");
function getValue<T>(value: T): T {
    return value;
}

let num = getValue<number>(100);
let name = getValue<string>("Kiran");

console.log(num);
console.log(name);
console.log("*****************************");
console.log("--- Generic Function with Array  ----");
function displayArray<T>(items: T[]): void {
    for (let item of items) {
        console.log(item);
    }
}

displayArray<number>([10, 20, 30]);

displayArray<string>(["Apple", "Banana", "Mango"]);

console.log("*****************************");
console.log("--- Generic Interface  ----");
//Generic Interface
interface Box<T> {
    value: T;
}

let numberBox: Box<number> = {
    value: 100
};

let stringBox: Box<string> = {
    value: "Hello"
};

console.log(numberBox.value);
console.log(stringBox.value);

console.log("*****************************");
console.log("--- Generic Class  ----");
//Generic Class
class Storage<T> {
    private data: T;

    constructor(value: T) {
        this.data = value;
    }

    getData(): T {
        return this.data;
    }
}

let numberStorage = new Storage<number>(100);

let stringStorage = new Storage<string>("TypeScript");

console.log(numberStorage.getData());
console.log(stringStorage.getData());
/*
Why do we use Generics?
- Code reusability.
- Type safety.
- Avoiding duplicate code.
- Creating reusable functions, classes, and interfaces.
*/
/*
Interview Question: What is the difference between any and Generics?

any disables type checking for a value, whereas Generics allow us to
 work with different data types while maintaining type safety.
*/