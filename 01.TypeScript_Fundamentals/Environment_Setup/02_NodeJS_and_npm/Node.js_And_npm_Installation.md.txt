
# Node.js and npm – Installation and Setup

## 1. Introduction

### What is Node.js?

Node.js is a JavaScript runtime environment that allows us to execute JavaScript code outside a web browser.

JavaScript normally runs inside a web browser. Node.js allows us to run JavaScript programs directly on our computer.

Node.js is required for TypeScript development because it provides the runtime environment needed to execute JavaScript files generated after TypeScript compilation.

### What is npm?

npm stands for Node Package Manager.

It is the default package manager installed along with Node.js.

npm is used to:

- Install JavaScript and TypeScript packages.
- Manage project dependencies.
- Install development tools.
- Run project scripts.

For example, we use npm to install TypeScript and Playwright packages.

**Important:** npm is automatically installed when we install Node.js using the official Windows installer. We do not need to install npm separately.

## 2. Download Node.js

### Step 1: Open the Official Website

1. Open Google Chrome or any web browser.
2. Enter the following website address in the address bar:

   https://nodejs.org/

3. Press Enter.
4. The official Node.js website will open.

### Step 2: Select the Windows Installer

1. Locate the download section.
2. Select the Windows installer.
3. Choose the Windows x64 installer with the `.msi` extension for a typical 64-bit Windows computer.
4. Prefer the recommended LTS version unless your project requires a specific version.

**Official Download Link:**

https://nodejs.org/en/download

## 3. Install Node.js

### Step 1: Locate the Downloaded Installer

1. Open File Explorer.
2. Open the Downloads folder.
3. Locate the downloaded Node.js installer.
4. Double-click the `.msi` file to start the installation.

### Step 2: Start the Setup Wizard

1. The Node.js Setup Wizard will appear.
2. Click Next.

### Step 3: Accept the License Agreement

1. Read the license agreement.
2. Select the option to accept the terms.
3. Click Next.

### Step 4: Select the Destination Folder

1. The installer will display the destination folder.
2. This is the location where Node.js will be installed.
3. Keep the default location unless you have a specific reason to change it.
4. Click Next.

### Step 5: Select the Features

The installer displays the features that will be installed.

Keep the default feature selection.

These features include:

- Node.js runtime.
- npm package manager.
- Online documentation shortcuts.
- Add to PATH.

The Add to PATH option allows Windows to recognize Node.js and npm commands from the terminal.

Click Next.

### Step 6: Additional Tools for Native Modules

The installer may display an option named:

**Automatically install the necessary tools**

This option is used to install additional tools required for building certain native Node.js modules.

These tools are not required for basic Node.js, npm, or TypeScript setup.

For our current TypeScript learning setup, we can leave this option unchecked.

Click Next.

### Step 7: Begin Installation

1. Review the installation settings.
2. Click Install.
3. If Windows displays a User Account Control prompt, allow the installer to make changes.
4. Wait for the installation process to complete.

### Step 8: Complete the Installation

1. The setup wizard will display the completion screen.
2. Click Finish.

Node.js and npm are now installed on the computer.

## 4. Verify Node.js Installation

After installation, we should verify that Node.js is working correctly.

### Step 1: Open Command Prompt

1. Press `Windows + S`.
2. Type `cmd`.
3. Open Command Prompt.

### Step 2: Check the Node.js Version

Execute the following command:

```cmd
node -v
```

This command displays the installed Node.js version.

Example output:

```text
v26.14.0
```

The version number may differ depending on the installed Node.js release.

If the version is displayed, Node.js is installed successfully.

## 5. Verify npm Installation

npm is installed automatically along with Node.js.

### Step 1: Check the npm Version

Execute the following command:

```cmd
npm -v
```

This command displays the installed npm version.

Example output:

```text
11.21.3
```

The version number may differ depending on the installed npm release.

If the version is displayed, npm is installed successfully.

## 6. Verify Installation Paths

We can also check the locations of Node.js and npm using the following commands.

### Check Node.js Location

```cmd
where node
```

This command displays the location of the Node.js executable.

### Check npm Location

```cmd
where npm
```

This command displays the location of the npm command files.

If the paths are displayed, Windows can locate these commands.

## 7. PowerShell Configuration for npm Commands

On some Windows systems, PowerShell may block the execution of `.ps1` scripts because of its execution policy.

For example, executing:

```powershell
npm -v
```

may display an error indicating that `npm.ps1` cannot be loaded because script execution is disabled.

This does not mean that npm is incorrectly installed.

### Solution: Use npm.cmd

Windows provides a command file named `npm.cmd`.

Instead of executing:

```powershell
npm -v
```

execute:

```powershell
npm.cmd -v
```

This executes npm through its Windows command file and avoids the PowerShell script execution restriction.

We can use the same approach for npm commands.

For example:

```powershell
npm.cmd install
```

**Important:**

- We do not need to change the PowerShell execution policy just to use npm.
- We can use `npm.cmd` commands in PowerShell.
- The `.cmd` extension is specific to the Windows command file.

## 8. Node.js and npm Setup Verification

Execute the following commands to verify the installation:

```cmd
node -v
npm -v
where node
where npm
```

If PowerShell blocks the normal npm command, use:

```powershell
npm.cmd -v
```

Node.js and npm are ready to use when their version information is displayed successfully.

## 9. Conclusion

Node.js and npm were successfully installed and configured on Windows.

Node.js provides the runtime environment for executing JavaScript code, while npm is used to install and manage packages.

These tools are essential for TypeScript development and Playwright automation testing.

---

**Tool:** Node.js

**Package Manager:** npm

**Platform:** Windows

**Purpose:** JavaScript and TypeScript Development
