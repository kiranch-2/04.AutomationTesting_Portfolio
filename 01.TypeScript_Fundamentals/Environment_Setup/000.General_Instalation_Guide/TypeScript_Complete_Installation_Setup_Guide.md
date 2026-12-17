
# TypeScript Complete Installation, Setup and First Program Guide

**Windows | Node.js | npm | TypeScript | Visual Studio Code**

## 1. Introduction

Before starting TypeScript programming, we need to install and configure the required software.

- **Node.js** – A JavaScript runtime environment. It allows JavaScript programs to run outside a web browser.
- **npm (Node Package Manager)** – The package manager included with Node.js. It installs and manages development tools and libraries.
- **TypeScript Compiler (tsc)** – Converts TypeScript source code into JavaScript code.
- **Visual Studio Code** – The code editor used to write, save and manage programs.

**Important:** npm is installed along with Node.js. TypeScript is installed separately using npm.

## 2. Download the Required Software

### 2.1 Node.js

Official download website: https://nodejs.org/

For this setup, the downloaded installer was:

`node-v26.14.0-x64.msi`

- Version: 26.14.0
- Operating system: Windows
- Architecture: 64-bit
- Installer format: MSI (.msi)

### 2.2 Visual Studio Code

Official download website: https://code.visualstudio.com/

Visual Studio Code was already installed on the computer, so the existing application was used.

### 2.3 TypeScript

Official website: https://www.typescriptlang.org/

TypeScript is installed later using npm; a separate TypeScript installer is not required.

## 3. Run the Node.js MSI Installer

After downloading the Node.js installer:

1. Open the downloaded `.msi` file.
2. Click Next.
3. Accept the license agreement.
4. Keep the default installation location.
5. Continue with the default installation options.
6. Click Install and wait for the installation to complete.

**Important: Automatically install the necessary tools**

**Recommendation:** Leave this optional checkbox unchecked for our current TypeScript and initial Playwright learning setup.

This option can launch the installation of additional development tools such as Chocolatey and Visual Studio Build Tools. These tools may be useful for compiling certain native Node.js packages, but they are not required for basic TypeScript programming or the initial Playwright setup.

During our installation, this option was selected. It launched the Chocolatey and Visual Studio installer process and displayed an error while downloading a Visual Studio channel file. This additional installation was not needed for our current setup.

For a normal setup, leave the checkbox unchecked and continue with the standard Node.js installation.

## 4. Open Windows PowerShell

After Node.js installation, open PowerShell to verify Node.js and npm.

1. Press `Win + R` on the keyboard.
2. The Run dialog box will open.
3. Type `powershell`.
4. Press Enter.

```powershell
powershell
```

PowerShell opens. Example prompt:

```powershell
PS C:\Users\DELL>
```

## 5. Verify Node.js Installation

Run this command:

```powershell
node -v
```

Our output:

```text
v26.14.0
```

The version number confirms that Node.js is installed. The `-v` option displays the version.

## 6. Verify npm Installation

npm is automatically installed along with Node.js. It is used to install, update and manage packages.

First, we tried:

```powershell
npm -v
```

PowerShell displayed an execution-policy error similar to:

```text
npm : File C:\Program Files\nodejs\npm.ps1 cannot be loaded
because running scripts is disabled on this system.
```

**Why did this happen?**

PowerShell attempted to run the `npm.ps1` script, but the current PowerShell execution policy did not allow it. This does not mean npm was incorrectly installed.

Use the Windows command file instead:

```powershell
npm.cmd -v
```

Our output:

```text
11.21.3
```

**Important:** In this PowerShell setup, use `npm.cmd` instead of `npm`. We do not need to change the PowerShell execution policy for this workflow.

## 7. Install TypeScript Globally Using npm

After confirming that Node.js and npm are working, install TypeScript:

```powershell
npm.cmd install -g typescript
```

**Command explanation:**

- `npm.cmd` – Runs the npm command through its Windows command file.
- `install` – Installs a package.
- `-g` – Installs the package globally.
- `typescript` – The package being installed.

Our installation output:

```text
added 2 packages in 8s
```

A global installation allows the TypeScript compiler to be used from different project folders without installing TypeScript separately in every project.

## 8. Verify TypeScript Compiler Installation

The TypeScript compiler command is `tsc`.

First, we tried:

```powershell
tsc --version
```

PowerShell displayed an execution-policy error similar to:

```text
tsc : File C:\Users\DELL\AppData\Roaming\npm\tsc.ps1
cannot be loaded because running scripts is disabled on this system.
```

Use the Windows command file instead:

```powershell
tsc.cmd --version
```

Our output:

```text
Version 7.0.2
```

**Important:** In our PowerShell environment, use `tsc.cmd` instead of `tsc`.

## 9. Troubleshooting: If Installation or Commands Fail

### Case 1: Node.js MSI installation fails

1. Read the installer error message.
2. Leave "Automatically install the necessary tools" unchecked.
3. Try the normal Node.js installation again.
4. After installation, open PowerShell and run `node -v`.

### Case 2: npm command displays an execution-policy error

If `npm -v` fails, try:

```powershell
npm.cmd -v
```

### Case 3: TypeScript installation fails

First verify that Node.js and npm are working. Then run:

```powershell
npm.cmd install -g typescript
```

If it still fails, read the displayed error and resolve that specific issue before retrying.

### Case 4: TypeScript version command displays an execution-policy error

If `tsc --version` fails, try:

```powershell
tsc.cmd --version
```

**Remember:** npm depends on Node.js. Install and verify Node.js first, verify npm next, and then install TypeScript.

## 10. Open Visual Studio Code

Open Visual Studio Code. We used the existing installation.

If Visual Studio Code needs to be installed, use the official download page:

https://code.visualstudio.com/

## 11. Create a TypeScript Project Folder

In Visual Studio Code:

1. Open Visual Studio Code.
2. Click File → Open Folder.
3. Create a new folder named `TypeScript`.
4. Select the folder and click Select Folder.
5. If a Workspace Trust prompt appears, select "Yes, I trust the authors" for your own project folder.

Our project folder location:

```text
D:\TypeScript
```

This folder will contain our TypeScript practice programs.

## 12. Create the First TypeScript File

In the Explorer panel on the left:

1. Click the New File icon.
2. Enter the filename `hello.ts`.
3. Press Enter.

The `.ts` extension represents a TypeScript source file.

## 13. Write the First TypeScript Program

Open `hello.ts` and enter:

```typescript
let message: string = "Hello TypeScript";

console.log(message);
```

### Code Explanation

**Line 1:**

```typescript
let message: string = "Hello TypeScript";
```

- `let` is used to declare a variable.
- `message` is the variable name.
- `string` specifies that the variable stores a string value.
- `"Hello TypeScript"` is the value assigned to the variable.

**Line 2:**

```typescript
console.log(message);
```

`console.log()` displays the value of `message` in the terminal.

### Save the File

Press `Ctrl + S` to save `hello.ts`.

**Important:** Always save the `.ts` file before compiling. If the file is not saved, the compiler may compile the previously saved version. We initially encountered this issue; saving the file resolved it.

## 14. Open the Visual Studio Code Terminal

1. Click Terminal in the top menu.
2. Select New Terminal.
3. Check that the terminal is inside the project folder.

Example:

```powershell
PS D:\TypeScript>
```

If the terminal opens in a different folder, navigate to the project folder before compiling.

## 15. Compile the TypeScript Program

Compile the source file using:

```powershell
tsc.cmd hello.ts
```

The TypeScript compiler reads `hello.ts` and generates `hello.js` in the same folder by default.

**Compilation Flow:**

```text
hello.ts
   |
   v
TypeScript Compiler (tsc)
   |
   v
hello.js
```

- `hello.ts` – TypeScript source code.
- `tsc` – TypeScript Compiler.
- `hello.js` – Generated JavaScript code.

## 16. Execute the Generated JavaScript File

After compilation, execute:

```powershell
node hello.js
```

**Expected Output:**

```text
Hello TypeScript
```

The first TypeScript program has now been successfully compiled and executed.

## 17. Final Project Folder Structure

After compilation, the project folder contains:

```text
D:\TypeScript
       |
       |---- hello.ts
       |
       |---- hello.js
```

- `hello.ts` – The original TypeScript source file written by us.
- `hello.js` – The JavaScript file generated by the TypeScript compiler.

## 18. Complete Commands Reference

| Purpose | Command |
|---|---|
| Open PowerShell | Win + R → powershell |
| Check Node.js version | `node -v` |
| Check npm version | `npm.cmd -v` |
| Install TypeScript globally | `npm.cmd install -g typescript` |
| Check TypeScript version | `tsc.cmd --version` |
| Compile TypeScript file | `tsc.cmd hello.ts` |
| Execute JavaScript file | `node hello.js` |

## 19. Important Concepts to Remember

- **Node.js** – Provides a runtime environment to execute JavaScript outside a web browser.
- **npm** – The package manager bundled with Node.js. We use it to install TypeScript and other packages.
- **TypeScript Compiler (tsc)** – Converts TypeScript code into JavaScript code.
- **Visual Studio Code** – The code editor used to write, save, organize and manage programs.
- **TypeScript file** – Uses the `.ts` extension.
- **JavaScript file** – Uses the `.js` extension.
- **Compilation** – The process of converting TypeScript code into JavaScript code.
- **Execution** – Node.js runs the generated JavaScript file.
- **PowerShell execution policy** – In our setup, use `npm.cmd` and `tsc.cmd` instead of `npm` and `tsc`. Changing the execution policy is not necessary for this workflow.

## 20. Installation Checklist

- [x] Node.js – Version 26.14.0
- [x] npm – Version 11.21.3
- [x] TypeScript Compiler – Version 7.0.2
- [x] Visual Studio Code – Installed and opened
- [x] PowerShell – Opened and commands verified
- [x] Project folder – `D:\TypeScript`
- [x] First TypeScript program – Successfully compiled and executed

## 21. Next Step: Start Learning TypeScript

Our installation and environment setup are complete. We can now begin learning TypeScript fundamentals in the following sequence:

1. Introduction to TypeScript
2. What is TypeScript?
3. Why Do We Need TypeScript?
4. TypeScript vs JavaScript
5. How TypeScript Works
6. Type Annotations
7. Basic Data Types
8. Variables – let, const and var

**Learning Goal:** Build strong TypeScript fundamentals before moving to Playwright automation testing with TypeScript.
