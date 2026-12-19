
# TypeScript – Installation and Setup

## 1. Introduction

TypeScript is a programming language developed by Microsoft.

It is a superset of JavaScript that adds static type checking and other development features.

TypeScript code cannot be executed directly by Node.js. It must first be compiled into JavaScript.

The TypeScript compiler converts TypeScript files (`.ts`) into JavaScript files (`.js`).

We use the TypeScript compiler to compile our TypeScript programs.

## 2. Prerequisites

Before installing TypeScript, make sure the following tools are installed:

1. Node.js
2. npm (Node Package Manager)
3. Visual Studio Code

Node.js and npm are required to install the TypeScript compiler.

Visual Studio Code is used to write and edit TypeScript programs.

## 3. Install TypeScript

TypeScript can be installed using npm.

We will install TypeScript globally so that the TypeScript compiler can be used from different folders on the computer.

### Step 1: Open Command Prompt or PowerShell Terminal

We can install TypeScript using either of the following:

- Windows Command Prompt.
- PowerShell.
- PowerShell Terminal inside Visual Studio Code.

### Step 2: Install TypeScript

**Option 1: Using Command Prompt**

Open Command Prompt and execute:

```cmd
npm install -g typescript
```

**Option 2: Using PowerShell**

Open PowerShell and execute:

```powershell
npm.cmd install -g typescript
```

The same command can also be executed in the PowerShell Terminal inside Visual Studio Code.

### Explanation

- `npm` is the Node Package Manager.
- `install` is used to install a package.
- `-g` stands for global installation.
- `typescript` is the package we want to install.

Global installation makes the TypeScript compiler available from different project folders.

Wait for the installation process to complete.

If the installation is successful, npm will display a message indicating that the package has been installed.

**Important:** Both commands perform the same installation. The `.cmd` extension is used in PowerShell to avoid the PowerShell script execution restriction.

## 4. PowerShell Configuration for TypeScript Commands

On some Windows systems, PowerShell may block the execution of `.ps1` scripts because of its execution policy.

For example, executing:

```powershell
npm -v
```

may display an error indicating that `npm.ps1` cannot be loaded because script execution is disabled.

Similarly, executing:

```powershell
tsc --version
```

may display an error indicating that `tsc.ps1` cannot be loaded.

This does not mean that npm or TypeScript is incorrectly installed.

### Solution: Use .cmd Commands

Windows provides command files named `npm.cmd` and `tsc.cmd`.

Instead of executing the normal commands in PowerShell, use the following commands:

**For npm:**

```powershell
npm.cmd -v
```

**For TypeScript compiler:**

```powershell
tsc.cmd --version
```

For installing TypeScript in PowerShell, use:

```powershell
npm.cmd install -g typescript
```

These commands can be executed in:

- Windows PowerShell.
- PowerShell Terminal inside Visual Studio Code.

**Important:**

- We do not need to change the PowerShell execution policy just to use npm or TypeScript.
- Use `npm.cmd` for npm commands in PowerShell.
- Use `tsc.cmd` for TypeScript compiler commands in PowerShell.
- The `.cmd` extension is specific to the Windows command file.

## 5. Verify TypeScript Installation

After installation, verify that the TypeScript compiler is working correctly.

### Option 1: Using Command Prompt

Execute:

```cmd
tsc --version
```

### Option 2: Using PowerShell

Execute:

```powershell
tsc.cmd --version
```

The same command can also be executed in the PowerShell Terminal inside Visual Studio Code.

Example output:

```text
Version 7.0.2
```

The version number may differ depending on the installed TypeScript release.

If the version is displayed, the TypeScript compiler is installed successfully.

## 6. Verify TypeScript Compiler Location

We can also check the location of the TypeScript compiler.

### Using Command Prompt

Execute:

```cmd
where tsc
```

### Using PowerShell

Execute:

```powershell
where.exe tsc
```

This command displays the location of the TypeScript compiler command files.

If the compiler location is displayed, Windows can locate the TypeScript compiler.

## 7. TypeScript Compiler Command

The TypeScript compiler is executed using the `tsc` command.

The compiler is responsible for converting TypeScript code into JavaScript code.

For example:

```cmd
tsc filename.ts
```

This command compiles the specified TypeScript file and generates a corresponding JavaScript file.

### Using PowerShell

If using PowerShell, execute:

```powershell
tsc.cmd filename.ts
```

The same command can be used in the PowerShell Terminal inside Visual Studio Code.

The generated JavaScript file can then be executed using Node.js.

The compilation and execution process is explained in the First TypeScript Program documentation.

## 8. TypeScript Installation Verification

Execute the following commands to verify the installation.

### Using Command Prompt

```cmd
node -v
npm -v
tsc --version
where tsc
```

### Using PowerShell or Visual Studio Code PowerShell Terminal

```powershell
node -v
npm.cmd -v
tsc.cmd --version
where.exe tsc
```

If the version information and compiler location are displayed successfully, the installation is complete.

## 9. Conclusion

TypeScript was successfully installed globally using npm.

The TypeScript compiler is now available to compile TypeScript (`.ts`) files into JavaScript (`.js`) files.

Node.js is used to execute the generated JavaScript files.

We can use normal commands in Command Prompt and `.cmd` commands in PowerShell, including the PowerShell Terminal inside Visual Studio Code.

The development environment is now ready for TypeScript programming.

---

**Tool:** TypeScript

**Developer:** Microsoft

**Package Manager:** npm

**Compiler Command:** tsc

**Platform:** Windows

**Purpose:** TypeScript Development
