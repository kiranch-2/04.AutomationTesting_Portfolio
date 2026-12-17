console.log("----- FOR...IN LOOP -----");

let student = {
    name: "Rahul",
    age: 21,
    course: "TypeScript"
};

// Access each property of the student object
for (let key in student) {
    console.log(key, ":", student[key as keyof typeof student]);
}

console.log("----- FOR...IN WITH ARRAY -----");

let colors: string[] = ["Red", "Green", "Blue"];

// Access array indexes
for (let index in colors) {
    console.log(index);
    console.log(colors[index]);
}