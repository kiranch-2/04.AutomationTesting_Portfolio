//Declaration Merging
//One interesting feature of TypeScript interfaces is Declaration Merging.
//It means that if we declare multiple interfaces with the same name, 
//TypeScript combines their properties and methods.

//For example, a library may already define an interface, 
// and we may need to add additional properties to it.
//TypeScript can combine compatible interface declarations.

interface Student {
    name: string;
}

interface Student {
    age: number;
}

interface Student {
    course: string;
}
let student: Student = {
    name: "Rahul",
    age: 21,
    course: "MCA"
};
console.log(student);