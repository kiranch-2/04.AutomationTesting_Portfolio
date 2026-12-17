
# Git and GitHub Desktop

## 1. Introduction

Git is a version control system that helps developers track changes made to their project files. It allows developers to maintain different versions of their code and return to an earlier version when required.

GitHub is an online platform where developers can store and manage their Git repositories. It also makes it easier to share code and collaborate with other developers.

GitHub Desktop is a graphical application that provides an easy way to work with Git and GitHub without using Git commands in the terminal.

In this guide, we will learn how to use Git and GitHub Desktop to manage project files and upload changes to GitHub.

## 2. Topics Covered

This guide covers the following topics:

- Understanding Git
- Understanding GitHub
- Understanding GitHub Desktop
- Difference Between Git, GitHub and GitHub Desktop
- Installing Git
- Creating a GitHub Account
- Installing GitHub Desktop
- Signing in to GitHub Desktop
- Configuring Git in GitHub Desktop
- Cloning a GitHub Repository
- Understanding the Local Repository
- Understanding Changes in GitHub Desktop
- Committing Changes
- Pushing Changes to GitHub
- Pulling Changes from GitHub

## 3. Understanding Git

Git is a version control system used to track changes in files and folders.

It maintains a history of changes made to a project. This helps developers understand what was changed, when it was changed, and allows them to restore earlier versions when necessary.

### Key Features of Git

- Tracks changes made to project files.
- Maintains the history of changes.
- Allows developers to create different branches.
- Helps manage different versions of a project.
- Supports collaboration between developers.

## 4. Understanding GitHub

GitHub is an online platform that provides hosting for Git repositories.

Developers use GitHub to store their project code online, maintain project history, share repositories, and collaborate with other developers.

### Key Features of GitHub

- Stores Git repositories online.
- Provides access to projects from different computers.
- Allows developers to share their code.
- Supports collaboration.
- Maintains project history.

## 5. Understanding GitHub Desktop

GitHub Desktop is a graphical user interface (GUI) application for working with Git repositories.

Instead of executing Git commands manually in the terminal, users can perform common Git operations using the application's interface.

### Key Features of GitHub Desktop

- Clone repositories from GitHub.
- View changes made to project files.
- Commit changes to the local repository.
- Push local commits to GitHub.
- Pull changes from GitHub.
- Manage branches.

## 6. Difference Between Git, GitHub and GitHub Desktop

**Git**

Git is the version control system that tracks changes in project files and maintains their history.

**GitHub**

GitHub is an online platform that hosts Git repositories and supports collaboration.

**GitHub Desktop**

GitHub Desktop is a graphical application that makes it easier to perform Git operations without typing commands.

## 7. Installing Git

Git must be installed on the computer to use Git-based version control.

### Steps to Install Git

1. Open a web browser.
2. Visit the official Git website: https://git-scm.com/
3. Open the Downloads section.
4. Select the Windows version.
5. Download the Git installer.
6. Run the downloaded installer.
7. Follow the installation instructions.
8. Complete the installation.

After installation, Git can be verified by opening Command Prompt or PowerShell and executing:

```bash
git --version
```

The command displays the installed Git version.

## 8. Creating a GitHub Account

A GitHub account is required to create and manage repositories on GitHub.

### Steps to Create a GitHub Account

1. Open a web browser.
2. Visit https://github.com/
3. Click Sign up.
4. Enter your email address.
5. Create a password and username.
6. Complete the verification process.
7. Follow the instructions to finish creating your account.

After creating the account, sign in to GitHub.

## 9. Installing GitHub Desktop

GitHub Desktop provides a graphical interface for managing Git repositories.

### Steps to Install GitHub Desktop

1. Open a web browser.
2. Visit https://desktop.github.com/
3. Download GitHub Desktop for Windows.
4. Run the downloaded installer.
5. Complete the installation.
6. Open GitHub Desktop.

## 10. Signing in to GitHub Desktop

After installing GitHub Desktop, connect it to your GitHub account.

### Steps to Sign In

1. Open GitHub Desktop.
2. Select **Sign in to GitHub.com**.
3. Follow the browser authentication process.
4. Authorize GitHub Desktop when prompted.
5. Return to GitHub Desktop.

After successful authentication, GitHub Desktop will be connected to your GitHub account.

## 11. Configuring Git in GitHub Desktop

GitHub Desktop uses the Git username and email address to identify the author of commits.

### Steps to Configure Git

1. Open GitHub Desktop.
2. Open **File → Options**.
3. Select the **Git** section.
4. Enter your Git username.
5. Enter your Git email address.
6. Save the configuration.

Use the name and email address that you want associated with your commits.

## 12. Cloning a GitHub Repository

Cloning means creating a local copy of an existing GitHub repository on your computer.

Once cloned, you can edit files locally and use GitHub Desktop to manage the changes.

### Steps to Clone a Repository

1. Open GitHub Desktop.
2. Select **File → Clone Repository**.
3. Open the **GitHub.com** tab.
4. Select the repository you want to clone.
5. Choose the local path where you want to save the repository.
6. Click **Clone**.

GitHub Desktop downloads the repository files to the selected location.

## 13. Understanding the Local Repository

A local repository is the copy of a Git repository stored on your computer.

When you clone a repository, GitHub Desktop creates a local copy containing the project files and Git version history.

You can open the local repository folder using:

**Repository → Show in Explorer**

This opens the repository folder in Windows File Explorer.

You can open and edit the project files using Visual Studio Code.

## 14. Understanding Changes in GitHub Desktop

Whenever you create, modify, or delete files inside the local repository, GitHub Desktop detects those changes.

Open GitHub Desktop and select the **Changes** tab to view the modified files.

GitHub Desktop displays:

- New files
- Modified files
- Deleted files

You can review the changes before committing them.

## 15. Committing Changes

A commit is a saved snapshot of the changes made to the local repository.

Before committing, provide a commit summary and, when useful, a description.

### Steps to Commit Changes

1. Open GitHub Desktop.
2. Select the **Changes** tab.
3. Review the modified files.
4. Enter a short commit message in the **Summary** field.
5. Enter additional details in the **Description** field, if required.
6. Click **Commit to main** (or the name of the current branch).

The changes are now committed to the local repository.

## 16. Pushing Changes to GitHub

Pushing means uploading local commits to the remote GitHub repository.

After committing changes, they are saved locally. To make those changes available on GitHub, push them to the remote repository.

### Steps to Push Changes

1. Open GitHub Desktop.
2. Make sure your changes have been committed.
3. Click **Push origin**.
4. Wait for the upload to complete.
5. Open your repository on GitHub in a web browser.
6. Refresh the repository page to verify the changes.

The committed changes are now available on GitHub.

## 17. Pulling Changes from GitHub

Pulling means downloading changes from the remote GitHub repository and updating the local repository.

This is useful when changes have been made directly on GitHub or from another computer.

### Steps to Pull Changes

1. Open GitHub Desktop.
2. Select the required repository.
3. Click **Fetch origin** to check for remote updates.
4. If updates are available, click **Pull origin**.
5. Wait for the operation to complete.

The local repository is now updated with the changes from GitHub.

## 18. Understanding the Basic GitHub Desktop Workflow

The following workflow explains how to update a project and upload the changes to GitHub.

1. Open the local repository.
2. Create or modify project files.
3. Save the changes.
4. Open GitHub Desktop.
5. Review the changes.
6. Enter a commit summary and description.
7. Click **Commit to main**.
8. Click **Push origin**.
9. Verify the changes on GitHub.

### Basic Workflow

Local Repository → Modify Files → Review Changes → Commit → Push → GitHub Repository

## 19. Conclusion

Git helps developers track and manage changes in project files.

GitHub provides an online platform for storing and sharing Git repositories.

GitHub Desktop provides a graphical interface for performing common Git operations.

By using Git and GitHub Desktop, developers can maintain project history, manage changes, and upload their work to GitHub without manually executing Git commands.
