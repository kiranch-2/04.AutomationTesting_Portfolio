
# PowerShell Command Execution

## 1. Introduction

PowerShell is a command-line shell available in Windows. We can use it to execute commands related to Node.js, npm, npx and TypeScript.

Normally, commands such as `npm`, `npx` and `tsc` can be executed directly in PowerShell.

However, on some Windows systems, PowerShell may block these commands because of its script execution policy.

In such cases, we can use the corresponding `.cmd` files to execute the commands without changing the PowerShell execution policy.

This document explains how to execute commands in PowerShell and how to use `.cmd` alternatives if Windows blocks the normal commands.

## 2. Topics Covered

In this document, we will understand:

1. Understanding PowerShell execution restrictions.
2. Executing normal commands in PowerShell.
3. Understanding the `.cmd` extension.
4. Using `npm` and `npm.cmd`.
5. Using `npx` and `npx.cmd`.
6. Using `tsc` and `tsc.cmd`.
7. Compiling TypeScript files into JavaScript files.
8. Executing the generated JavaScript file.
9. Difference between Command Prompt and PowerShell.

## 3. Understanding PowerShell Execution Restrictions

PowerShell has an execution policy that controls how PowerShell scripts are executed.

Some commands, such as `npm` and `tsc`, may have both PowerShell script files (`.ps1`) and Windows command files (`.cmd`).

When we execute a command in PowerShell, it may select the `.ps1` version.

For example, when we execute:

```powershell
npm -v
```

PowerShell may try to execute `npm.ps1`.

Similarly, when we execute:

```powershell
tsc --version
```

PowerShell may try to execute `tsc.ps1`.

If script execution is restricted, PowerShell may display an error such as:

```text
npm.ps1 cannot be loaded because running scripts is disabled on this system.
```

This does not mean that npm or TypeScript is incorrectly installed.

It simply means that PowerShell is preventing the execution of the PowerShell script because of its execution policy.

In this situation, we can use the corresponding `.cmd` command instead.

## 4. Using Commands in PowerShell

We should first try to execute commands using their normal names.

For example:

```powershell
npm -v
npx --version
tsc --version
```

If these commands execute successfully, there is no need to add the `.cmd` extension.

However, if PowerShell blocks any of these commands because of script execution restrictions, we can use the corresponding `.cmd` command.

### Using the .cmd Extension

The `.cmd` extension represents a Windows command file.

For example:

- `npm.cmd` is the Windows command file for npm.
- `npx.cmd` is the Windows command file for npx.
- `tsc.cmd` is the Windows command file for the TypeScript compiler.

These command files allow us to execute the commands without using their PowerShell script versions.

For example:

Normal command:

```powershell
npm -v
```

If PowerShell blocks it, use:

```powershell
npm.cmd -v
```

Similarly:

Normal command:

```powershell
tsc --version
```

If PowerShell blocks it, use:

```powershell
tsc.cmd --version
```

**Important:** We do not need to add `.cmd` every time. First try the normal command. Use `.cmd` only if PowerShell blocks it.

## 5. Understanding npm.cmd

npm stands for Node Package Manager. It is used to install and manage JavaScript and Node.js packages.

We can check the npm version using:

```powershell
npm -v
```

If PowerShell blocks this command, use:

```powershell
npm.cmd -v
```

### Installing TypeScript

We can install TypeScript globally using npm.

Normal command:

```powershell
npm install -g typescript
```

If PowerShell blocks the command, use:

```powershell
npm.cmd install -g typescript
```

Here:

- `npm` is the Node Package Manager.
- `install` is used to install a package.
- `-g` installs the package globally.
- `typescript` is the package we want to install.

## 6. Understanding npx.cmd

npx is a command-line tool that comes with npm.

It is used to execute commands provided by packages.

For example, TypeScript provides a command-line executable called `tsc`.

We can use npx to execute the TypeScript compiler.

Normal command:

```powershell
npx tsc .\003.Operators.ts
```

If PowerShell blocks the command, use:

```powershell
npx.cmd tsc .\003.Operators.ts
```

Here:

- `npx` executes a package command.
- `tsc` is the TypeScript compiler.
- `.\003.Operators.ts` is the TypeScript file that we want to compile.

If the required package is not available locally, npx may attempt to obtain it from the npm registry.

**Important:** `npx` is not another method of installing TypeScript. It is used to execute package commands.

Since we have already installed TypeScript globally, we can also compile files directly using `tsc` or `tsc.cmd`.

## 7. Understanding tsc.cmd

`tsc` stands for TypeScript Compiler.

It is used to compile TypeScript files (`.ts`) into JavaScript files (`.js`).

We can check the installed TypeScript compiler version using:

```powershell
tsc --version
```

If PowerShell blocks this command, use:

```powershell
tsc.cmd --version
```

Similarly, we can compile a TypeScript file using:

Normal command:

```powershell
tsc .\003.Operators.ts
```

If PowerShell blocks it, use:

```powershell
tsc.cmd .\003.Operators.ts
```

## 8. Compiling TypeScript Files into JavaScript Files

Let's understand how to compile a TypeScript file using PowerShell.

Suppose we have a TypeScript file named:

`003.Operators.ts`

We can compile it using the following command:

```powershell
tsc .\003.Operators.ts
```

If PowerShell blocks the command, use:

```powershell
tsc.cmd .\003.Operators.ts
```

Alternatively, we can use npx:

```powershell
npx tsc .\003.Operators.ts
```

If PowerShell blocks it, use:

```powershell
npx.cmd tsc .\003.Operators.ts
```

After successful compilation, TypeScript generates a JavaScript file with the same name:

`003.Operators.js`

The generated JavaScript file is created in the same directory by default.

## 9. Executing the Generated JavaScript File

After compiling the TypeScript file, we can execute the generated JavaScript file using Node.js.

Command:

```powershell
node .\003.Operators.js
```

Here:

- `node` is the Node.js runtime.
- `.\003.Operators.js` is the JavaScript file that we want to execute.

Unlike npm and tsc, the `node` command can normally be executed directly in PowerShell without adding `.cmd`.

### Complete Compilation and Execution Process

The complete process is:

**Step 1: Compile the TypeScript file**

```powershell
tsc .\003.Operators.ts
```

If PowerShell blocks the command:

```powershell
tsc.cmd .\003.Operators.ts
```

**Step 2: Execute the generated JavaScript file**

```powershell
node .\003.Operators.js
```

We can also compile the file using npx:

```powershell
npx tsc .\003.Operators.ts
```

If PowerShell blocks it:

```powershell
npx.cmd tsc .\003.Operators.ts
```

Then execute the generated JavaScript file using:

```powershell
node .\003.Operators.js
```

## 10. Command Prompt vs PowerShell

Both Command Prompt and PowerShell allow us to execute Node.js, npm and TypeScript commands.

However, there can be a difference in how they handle command files and PowerShell scripts.

### In Command Prompt

We can normally execute commands directly:

```cmd
npm -v
npx --version
tsc --version
```

To compile a TypeScript file:

```cmd
tsc .\003.Operators.ts
```

To execute the generated JavaScript file:

```cmd
node .\003.Operators.js
```

### In PowerShell

First, try the normal commands:

```powershell
npm -v
npx --version
tsc --version
```

If PowerShell blocks any command because of script execution restrictions, use its `.cmd` alternative:

```powershell
npm.cmd -v
npx.cmd --version
tsc.cmd --version
```

To compile a TypeScript file:

```powershell
tsc.cmd .\003.Operators.ts
```

To execute the generated JavaScript file:

```powershell
node .\003.Operators.js
```

### Quick Command Reference

| Operation | Command Prompt | PowerShell (if normal command is blocked) |
|---|---|---|
| Check npm version | `npm -v` | `npm.cmd -v` |
| Check npx version | `npx --version` | `npx.cmd --version` |
| Check TypeScript version | `tsc --version` | `tsc.cmd --version` |
| Install TypeScript | `npm install -g typescript` | `npm.cmd install -g typescript` |
| Compile TypeScript | `tsc file.ts` | `tsc.cmd file.ts` |
| Compile using npx | `npx tsc file.ts` | `npx.cmd tsc file.ts` |
| Execute JavaScript | `node file.js` | `node file.js` |

**Note:** In PowerShell, use the `.cmd` version only when the normal command is blocked. If the normal command works, continue using it.

The same approach applies to the PowerShell terminal inside Visual Studio Code.

## 11. Conclusion

PowerShell may sometimes restrict the execution of `.ps1` scripts because of its execution policy.

This can affect commands such as `npm`, `npx` and `tsc`.

To handle this situation:

1. First, execute the command using its normal name.
2. If PowerShell blocks it, use the corresponding `.cmd` command.
3. Use `node` normally to execute the generated JavaScript file.
4. There is no need to change the PowerShell execution policy just to use these `.cmd` alternatives.

This approach allows us to work with Node.js, npm and TypeScript commands in PowerShell and the integrated terminal of Visual Studio Code.

