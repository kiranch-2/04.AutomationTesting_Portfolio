// export {} makes this file a separate module.
// It prevents variables in this file from conflicting
// with global variables declared in other TypeScript files.

export {};
//A readonly tuple cannot be modified after initialization.
console.log("---------------");
console.log("******  Readonly Tuples ********* ");

let person2: readonly [string, number] = ["Amit", 25];
console.log(person2);
person2[0] = "Ravi";
console.log("---------------");
console.log("******  Readonly Tuples ********* ");

// Run with both the command it will give error 
//npx.cmd tsc .\024.TestTupleReadOnly.ts
//tsc.cmd .\024.TestTupleReadOnly.ts 
