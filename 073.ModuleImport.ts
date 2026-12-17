/*
Notice the difference:
- Named exports are imported using curly braces.
- Default exports are imported without curly braces.
*/

import { add, subtract } from "./072.ModuleExport.js";
import greet from "./074.DefaultExport.js";
//The ./ indicates that the file is in the current directory.

console.log("*****************************");
console.log("--- Named exports  ----");
console.log(add(10, 20));
console.log(subtract(30, 10));

console.log("*****************************");
console.log("--- Default exports  ----");
greet();

console.log("*****************************");
console.log("--- Importing with an Alias  ----");

import { add as calculateSum } from "./072.ModuleExport.js";
console.log(calculateSum(10, 20));

console.log("*****************************");
console.log("--- greetAnother  ----");
import greetAnother from "./074.DefaultExportAnother.js";
greetAnother();

/*
Why do we use Modules?
- To organize large applications.
- To reuse code across different files.
- To make programs easier to maintain.
- To avoid writing everything in a single file.
*/
/*
Interview Question: What is the difference between Named Export and Default Export?

Named exports allow us to export multiple members from a file.
Default export allows one default member per module.
*/