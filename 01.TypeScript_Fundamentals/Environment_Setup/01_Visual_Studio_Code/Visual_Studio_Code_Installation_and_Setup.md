
# Visual Studio Code – Installation and Setup

## 1. Introduction

Visual Studio Code is a free source code editor developed by Microsoft.

It is used to write, edit and manage source code in different programming languages, including TypeScript.

In this project, Visual Studio Code is used as the primary code editor for TypeScript development.

## 2. Download Visual Studio Code

### Step 1: Open the Official Website

1. Open Google Chrome or any web browser.
2. Enter the following website address in the address bar:

   https://code.visualstudio.com/

3. Press Enter.
4. The official Visual Studio Code website will open.

### Step 2: Download Visual Studio Code for Windows

1. Locate the Download for Windows button.
2. Select the appropriate Windows installer.
3. For a typical 64-bit Windows computer, select the Windows x64 installer.
4. Download the installer.

**Official Download Link:**

https://code.visualstudio.com/

## 3. Install Visual Studio Code

### Step 1: Locate the Downloaded Installer

1. Open File Explorer.
2. Open the Downloads folder.
3. Locate the downloaded Visual Studio Code installer.
4. Double-click the installer to start the installation.

### Step 2: Accept the License Agreement

1. The Visual Studio Code Setup window will appear.
2. Read the license agreement.
3. Select the option to accept the agreement.
4. Click Next.

### Step 3: Select the Destination Location

1. The installer will display the destination folder.
2. This is the location where Visual Studio Code will be installed.
3. Keep the default location unless you have a specific reason to change it.
4. Click Next.

### Step 4: Select the Start Menu Folder

1. The installer will display the Start Menu folder selection.
2. Keep the default folder.
3. Click Next.

## 4. Configure Additional Installation Options

The installer provides additional options to configure Visual Studio Code.

These options may include:

- Create a desktop icon.
- Add to PATH (requires shell restart).
- Add "Open with Code" action to Windows File Explorer.
- Register Code as an editor for supported file types.

Select the required options before continuing.

### Add to PATH

Select the following option:

**Add to PATH (requires shell restart)**

This option configures the Visual Studio Code command-line location in the Windows PATH environment variable.

It allows us to execute Visual Studio Code commands from Command Prompt and PowerShell.

### Open with Code Options

The installer may also provide the following options:

- Add "Open with Code" action to the Windows File Explorer file context menu.
- Add "Open with Code" action to the Windows File Explorer directory context menu.

These options allow us to open files or folders directly in Visual Studio Code using the right-click menu.

After selecting the required options:

1. Click Next.
2. Review the installation settings.
3. Click Install.

## 5. Complete the Installation

1. Wait for the installation process to complete.
2. The setup wizard will display the completion screen.
3. Select Launch Visual Studio Code if the option is available.
4. Click Finish.

Visual Studio Code will be installed successfully.

## 6. First Launch of Visual Studio Code

When Visual Studio Code opens for the first time, its Welcome screen may appear.

The Welcome screen provides options such as:

- Open a project.
- Create a new file.
- Customize the editor.
- Explore available features.

We can use these options to get started with Visual Studio Code.

## 7. Manually Add Visual Studio Code to PATH

If the Add to PATH option was not selected during installation, we can add the Visual Studio Code command-line directory manually.

There is no need to reinstall Visual Studio Code.

### Step 1: Open the Run Dialog

1. Press `Windows + R` on the keyboard.
2. The Run dialog box will appear.
3. Type the following command:

   `sysdm.cpl`

4. Press Enter.

The System Properties window will open.

### Step 2: Open Advanced System Settings

1. Select the Advanced tab.
2. Locate the Environment Variables button.
3. Click Environment Variables.

The Environment Variables window will open.

### Step 3: Select User Variables

The Environment Variables window contains two sections:

- User variables for your username.
- System variables.

For this setup, we will modify the User PATH variable.

1. Locate the section named User variables for your username.
2. Find the variable named `Path`.
3. Select `Path`.
4. Click Edit.

**Important:**

- We are modifying the User PATH variable only.
- We do not need to change the System PATH variable.
- Existing PATH entries must not be deleted or modified.

### Step 4: Add a New PATH Entry

1. The Edit Environment Variable window will open.
2. Click the New button.
3. A new empty row will appear.
4. Enter the Visual Studio Code command-line directory.

For a typical Windows User Installer installation, the path may look like this:

```text
C:\Users\YourUserName\AppData\Local\Programs\Microsoft VS Code\bin
```

5. Press Enter to confirm the entry.

**Note:** Replace `YourUserName` with the actual Windows username. Verify the actual Visual Studio Code installation location before adding the path.

### Step 5: Save the Changes

1. Click OK in the Edit Environment Variable window.
2. Click OK in the Environment Variables window.
3. Click OK in the System Properties window.

The Visual Studio Code command-line directory is now added to the User PATH variable.

### Step 6: Restart the Terminal

1. Close any previously opened Command Prompt windows.
2. Close any previously opened PowerShell windows.
3. Open a new Command Prompt window.

A complete Windows restart is normally not required.

## 8. Verify the PATH Configuration

After installation or manual PATH configuration, verify that the Visual Studio Code command works correctly.

### Step 1: Open Command Prompt

1. Press `Windows + S`.
2. Type `cmd`.
3. Open Command Prompt.

### Step 2: Check the Visual Studio Code Version

Execute the following command:

```cmd
code --version
```

If PATH is configured correctly, the installed Visual Studio Code version information will be displayed.

### Step 3: Check the Visual Studio Code Command Location

Execute:

```cmd
where code
```

This command displays the location of the Visual Studio Code command-line executable.

### Step 4: Launch Visual Studio Code

Execute:

```cmd
code
```

Visual Studio Code should launch successfully.

If these commands work correctly, the PATH configuration is successful.

## 9. Conclusion

Visual Studio Code was installed and configured as the primary code editor for TypeScript development.

The setup process included downloading the Windows installer, configuring additional installation options, adding Visual Studio Code to PATH and verifying the command-line configuration.

Visual Studio Code is now ready to be used for TypeScript development.

---

**Tool:** Visual Studio Code

**Developer:** Microsoft

**Platform:** Windows

**Purpose:** TypeScript Development
