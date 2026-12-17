
# First TypeScript Program

## 1. Introduction

In this section, we will create and execute our first TypeScript program.

We will learn how to create a TypeScript file, write a simple program, compile it into JavaScript, and execute the generated JavaScript file using Node.js.

This will help us understand the basic workflow of writing and running a TypeScript program.

## 2. Topics Covered

In this section, we will understand:

1. Creating the first TypeScript file.
2. Writing the first TypeScript program.
3. Understanding the program line by line.
4. Opening the integrated terminal in Visual Studio Code.
5. Compiling the TypeScript file into JavaScript.
6. Understanding the generated JavaScript file.
7. Executing the JavaScript file using Node.js.
8. Understanding the program output.
9. Complete TypeScript compilation and execution flow.

## 3. Creating the First TypeScript File

First, open your project folder in Visual Studio Code.

Follow these steps:

1. Open Visual Studio Code.
2. Open your TypeScript project folder.
3. In the Explorer panel, right-click the folder where you want to create the program.
4. Select **New File**.
5. Enter the file name:

   `FirstProgram.ts`

6. Press Enter.

The `.ts` extension indicates that this is a TypeScript file.

## 4. Writing the First TypeScript Program

Write the following code in `FirstProgram.ts`:

```typescript
let message: string = "Hello, TypeScript!";

console.log(message);
```

Save the file using:

`Ctrl + S`

## 5. Understanding the Program

Let's understand the program line by line.

### Line 1

```typescript
let message: string = "Hello, TypeScript!";
```

**let**

The `let` keyword is used to declare a variable.

**message**

`message` is the name of the variable.

**: string**

The `string` type annotation specifies that the variable can store string values.

**=**

The assignment operator (`=`) assigns a value to the variable.

**"Hello, TypeScript!"**

This is a string value assigned to the variable.

Therefore, the variable `message` stores the text `"Hello, TypeScript!"`.

### Line 2

```typescript
console.log(message);
```

`console.log()` is used to display information in the console.

Here, we are passing the variable `message` to `console.log()`.

It displays the value stored in the variable.

## 6. Opening the Terminal in Visual Studio Code

To compile and execute our TypeScript program, we need to open the integrated terminal.

Follow these steps:

1. Open Visual Studio Code.
2. Click the **Terminal** menu.
3. Select **New Terminal**.
4. The terminal will open at the bottom of the Visual Studio Code window.

Make sure that the terminal is opened in the folder containing `FirstProgram.ts`.

## 7. Compiling the TypeScript Program

TypeScript code cannot be executed directly by Node.js.

First, we need to compile the TypeScript file into JavaScript using the TypeScript compiler.

Enter the following command in the terminal:

```powershell
tsc .\FirstProgram.ts
```

If PowerShell blocks the command because of script execution restrictions, use:

```powershell
tsc.cmd .\FirstProgram.ts
```

After successful compilation, the TypeScript compiler generates a JavaScript file named:

`FirstProgram.js`

The generated JavaScript file is created in the same directory by default.

### Understanding the Compilation Command

```powershell
tsc .\FirstProgram.ts
```

- `tsc` is the TypeScript compiler.
- `.\` indicates the current directory.
- `FirstProgram.ts` is the TypeScript file that we want to compile.

The compiler converts the TypeScript code into JavaScript code.

## 8. Understanding the Generated JavaScript File

After compilation, open the generated `FirstProgram.js` file.

It will contain JavaScript code similar to the following:

```javascript
var message = "Hello, TypeScript!";
console.log(message);
```

Notice that the TypeScript type annotation `: string` is not present in the generated JavaScript file.

This is because TypeScript type annotations are used during development and type checking. They are removed during compilation.

The generated JavaScript file contains the code that Node.js will execute.

## 9. Executing the JavaScript File

After successful compilation, we can execute the generated JavaScript file using Node.js.

Enter the following command in the terminal:

```powershell
node .\FirstProgram.js
```

Here:

- `node` is the Node.js runtime.
- `.\FirstProgram.js` is the JavaScript file that we want to execute.

Node.js executes the JavaScript code and displays the output in the terminal.

## 10. Understanding the Output

After executing the program, we get the following output:

```text
Hello, TypeScript!
```

This output is displayed because `console.log(message)` prints the value stored in the `message` variable.

## 11. Complete TypeScript Compilation and Execution Flow

The complete process of writing and executing a TypeScript program is:

**Step 1: Write the TypeScript program**

Create `FirstProgram.ts` and write the TypeScript code.

**Step 2: Compile the TypeScript file**

Use the TypeScript compiler:

```powershell
tsc .\FirstProgram.ts
```

If PowerShell blocks the command:

```powershell
tsc.cmd .\FirstProgram.ts
```

**Step 3: Generate the JavaScript file**

The compiler generates:

`FirstProgram.js`

**Step 4: Execute the JavaScript file**

Use Node.js:

```powershell
node .\FirstProgram.js
```

**Step 5: View the output**

```text
Hello, TypeScript!
```

### Compilation and Execution Flow

```text
FirstProgram.ts
       |
       v
TypeScript Compiler (tsc)
       |
       v
FirstProgram.js
       |
       v
Node.js
       |
       v
Output: Hello, TypeScript!
```

## 12. Conclusion

In this section, we created and executed our first TypeScript program.

We learned how to:

- Create a TypeScript file.
- Declare a variable with a string type annotation.
- Display a variable's value using `console.log()`.
- Compile a TypeScript file into JavaScript.
- Execute the generated JavaScript file using Node.js.

We also understood that TypeScript code is first compiled into JavaScript, and then the generated JavaScript code is executed by Node.js.
