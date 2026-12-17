/*
Modules allow us to divide a large program into smaller, manageable files.

Instead of writing all the code in one file, we can create
 separate files for different functionalities.
*/
//Here, both functions are exported so that other files can use them.
export function add(a: number, b: number): number {
    return a + b;
}

export function subtract(a: number, b: number): number {
    return a - b;
}