
# TypeScript Configuration

## 1. Introduction

When we work with TypeScript, we write our code in `.ts` files. The TypeScript compiler converts these files into JavaScript files.

For a small program, we can compile a TypeScript file directly using the TypeScript compiler.

For example:

```powershell
tsc.cmd hello.ts
```

However, when we work on a larger project containing multiple TypeScript files and folders, managing compilation settings becomes more difficult.

To manage these settings in one place, TypeScript provides a configuration file called `tsconfig.json`.

In this section, we will understand what `tsconfig.json` is, why we need it, how to create it, and how to use it for compiling TypeScript projects.

## 2. Topics Covered

In this section, we will understand:

1. What is `tsconfig.json`?
2. Why Do We Need `tsconfig.json`?
3. Creating a `tsconfig.json` File.
4. Understanding Important Compiler Options.
5. Compiling TypeScript Using `tsconfig.json`.

## 3. What is tsconfig.json?

`tsconfig.json` is a configuration file used by the TypeScript compiler.

It contains settings that tell the TypeScript compiler how to compile TypeScript files in a project.

For example, it can specify:

- Which JavaScript version should be generated.
- Which module system should be used.
- Whether strict type checking should be enabled.
- Where the TypeScript source files are located.
- Where the generated JavaScript files should be stored.

The TypeScript compiler reads these settings from `tsconfig.json` when we compile the project using the configuration file.

## 4. Why Do We Need tsconfig.json?

When we have only one TypeScript file, we can compile it directly.

For example:

```powershell
tsc.cmd hello.ts
```

But a real project may contain multiple TypeScript files and folders.

For example:

```text
TypeScript/
    hello.ts
    student.ts
    employee.ts
```

As the project grows, we may need to manage different compilation settings.

Without `tsconfig.json`, we may need to specify files and compiler options through commands.

With `tsconfig.json`, we can define the compiler settings in one place.

After creating the configuration file, we can simply execute:

```powershell
tsc.cmd
```

The TypeScript compiler reads `tsconfig.json` and compiles the project according to the specified settings.

Therefore, `tsconfig.json` helps us manage TypeScript project compilation in an organized way.

## 5. Creating a tsconfig.json File

We can generate a TypeScript configuration file using the following command.

First, open the project folder in Visual Studio Code.

Open the integrated terminal:

**Terminal → New Terminal**

Make sure that the terminal is inside the TypeScript project folder.

Run:

```powershell
tsc.cmd --init
```

We use `tsc.cmd` because PowerShell may block the normal `tsc` command due to its script execution policy.

If the normal `tsc --init` command works in your terminal, you can use that instead.

After executing the command successfully, TypeScript creates a file named:

`tsconfig.json`

This file contains the default TypeScript compiler configuration.

Open `tsconfig.json` from the Explorer panel to view its contents.

## 6. Understanding Important Compiler Options

The `tsconfig.json` file contains different compiler options.

Let's understand some important options.

### 6.1 target

The `target` option specifies the JavaScript version that the TypeScript compiler should generate.

Example:

```json
{
  "compilerOptions": {
    "target": "ES2020"
  }
}
```

Here, `ES2020` specifies the JavaScript language version for the generated output.

### 6.2 module

The `module` option specifies the module system used for the generated JavaScript code.

Example:

```json
{
  "compilerOptions": {
    "module": "commonjs"
  }
}
```

Here, `commonjs` is one of the module systems supported by TypeScript.

### 6.3 strict

The `strict` option enables a group of strict type-checking options.

Example:

```json
{
  "compilerOptions": {
    "strict": true
  }
}
```

When `strict` is set to `true`, TypeScript performs stricter type checking and helps identify potential errors during development.

### 6.4 rootDir

The `rootDir` option specifies the root folder containing the TypeScript source files.

Example:

```json
{
  "compilerOptions": {
    "rootDir": "./src"
  }
}
```

Here, `./src` indicates that our TypeScript source files are located inside the `src` folder.

### 6.5 outDir

The `outDir` option specifies the folder where the generated JavaScript files should be stored.

Example:

```json
{
  "compilerOptions": {
    "outDir": "./dist"
  }
}
```

Here, `./dist` indicates that the generated JavaScript files should be placed inside the `dist` folder.

### 6.6 Putting the Options Together

The above options can be combined in one configuration:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "strict": true,
    "rootDir": "./src",
    "outDir": "./dist"
  }
}
```

This is an example configuration to understand these options. We will use suitable settings when configuring our actual project.

## 7. Compiling TypeScript Using tsconfig.json

After creating `tsconfig.json` and configuring the compiler options, we can compile the project using the TypeScript compiler.

Open the terminal in the folder containing `tsconfig.json`.

Run:

```powershell
tsc.cmd
```

If the normal command works in PowerShell, we can also use:

```powershell
tsc
```

The TypeScript compiler automatically looks for `tsconfig.json` in the current directory and uses its configuration settings.

For example, if we have specified:

```json
{
  "compilerOptions": {
    "rootDir": "./src",
    "outDir": "./dist"
  }
}
```

The compiler uses the `src` folder as the source directory and places the generated JavaScript files in the `dist` folder, provided the source files are included in the project.

We can also check TypeScript errors without generating JavaScript files by using:

```powershell
tsc.cmd --noEmit
```

This command performs type checking without producing JavaScript output.

## 8. Conclusion

In this section, we learned about TypeScript project configuration and the purpose of the `tsconfig.json` file.

We understood:

- What `tsconfig.json` is.
- Why it is useful in TypeScript projects.
- How to create it using `tsc --init`.
- Important compiler options such as `target`, `module`, `strict`, `rootDir`, and `outDir`.
- How to compile a TypeScript project using its configuration file.

The `tsconfig.json` file helps us manage compiler settings in one place and makes working with larger TypeScript projects more organized.
