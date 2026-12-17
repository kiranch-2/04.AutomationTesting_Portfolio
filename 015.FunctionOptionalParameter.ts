
// Optional Parameter
function greet(name: string, age?: number) {
    console.log("Name =", name);

    console.log("Age =", age);
}

greet("Rahul");
greet("Priya", 22);

// Optional and Default Parameter
function greet2(name: string, age?: number = 1000) {
    console.log("Name =", name);

    console.log("Age =", age);
}