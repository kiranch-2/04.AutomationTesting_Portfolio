
# Playwright – Future Planning
## Configuration Practical Implementation and Automation Project

## 1. Purpose

We have studied the important configuration options available in `playwright.config.ts` at the conceptual and syntax level.

However, we have not yet implemented and verified all these options in a practical automation project.

During future project development, we will revisit these configuration options and implement them practically.

**Our Goal:**

- Understand how each configuration option works.
- Implement the configuration in a real project.
- Execute tests and observe the results.
- Locate generated files and verify them.
- Develop confidence in debugging and test execution.

---

# 2. Future Practical Implementation Plan

## 2.1 Screenshot Testing

**Objective:** Understand how Playwright captures screenshots and where the generated images are stored.

### Activities

- Create a screenshot test.
- Open a webpage using Playwright.
- Capture a screenshot manually using `page.screenshot()`.
- Save the screenshot inside a custom `screenshots` folder.
- Configure automatic screenshots using `screenshot: 'only-on-failure'`.
- Create one test that intentionally fails.
- Run the test.
- Open the `test-results` folder.
- Locate the automatically generated failure screenshot.
- Open the image and verify the webpage state.

### Things to Verify

- Difference between manual and automatic screenshots.
- Difference between `screenshots/` and `test-results/`.
- How to specify a custom screenshot path.
- How to view the generated PNG file.

**Expected Understanding:** We should know how to capture screenshots, where they are stored, and how to inspect them.

---

## 2.2 Video Recording

**Objective:** Understand how Playwright records browser activity during test execution.

### Activities

- Configure `video: 'retain-on-failure'`.
- Create a test that performs multiple browser actions.
- Execute the test.
- Intentionally fail one test.
- Locate the generated `video.webm` file inside `test-results`.
- Open the video using VLC or another compatible media player.
- Watch the recording and observe the test execution.

### Things to Verify

- How video recording works.
- Where video files are stored.
- Why Playwright uses the `.webm` format.
- Difference between `on`, `off`, `retain-on-failure` and `on-first-retry`.
- How to inspect a recorded video.

**Expected Understanding:** We should be able to generate, locate and play Playwright video recordings.

---

## 2.3 Trace Viewer

**Objective:** Learn how to debug test execution using Trace Viewer.

### Activities

- Configure `trace: 'on-first-retry'`.
- Create a test containing multiple actions.
- Introduce a test failure.
- Configure retries if required.
- Run the test.
- Locate `trace.zip` inside `test-results`.
- Open the trace using the Playwright command.

```powershell
npx playwright show-trace test-results/path-to-test/trace.zip
```

- Explore the Trace Viewer.
- Inspect individual actions.
- Check screenshots and DOM snapshots.
- Inspect errors and network activity.

### Things to Verify

- Where trace files are stored.
- How to open Trace Viewer.
- How to inspect individual test actions.
- How Trace Viewer helps in debugging.

**Expected Understanding:** We should be able to investigate failed tests using Trace Viewer.

---

## 2.4 HTML Report

**Objective:** Understand how Playwright generates and displays test execution reports.

### Activities

- Configure the HTML reporter.

```typescript
reporter: 'html'
```

- Execute multiple tests.
- Include passed and failed tests.
- Generate the HTML report.
- Locate the `playwright-report` folder.
- Find `index.html`.
- Open the report using:

```powershell
npx playwright show-report
```

- Inspect passed, failed and skipped tests.
- Open the error details of a failed test.
- Check available screenshots, videos and traces.

### Things to Verify

- Difference between `test-results` and `playwright-report`.
- Where the HTML report is stored.
- How to open the report.
- How to inspect test execution results.

**Expected Understanding:** We should be able to generate and analyze Playwright HTML reports.

---

## 2.5 Authentication and Storage State

**Objective:** Understand how authentication state can be saved and reused.

### Activities

- Create a login test.
- Log in to a test website.
- Save the authenticated browser state.
- Generate an authentication JSON file.
- Store it inside the `.auth` folder.
- Configure `storageState` in `playwright.config.ts`.
- Open an authenticated page without performing login again.
- Verify whether the authenticated session is maintained.

### Things to Verify

- What cookies are.
- What Local Storage is.
- What `storageState` contains.
- How authentication state is saved.
- How saved authentication state is reused.
- How to protect authentication files from GitHub uploads.

Example folder structure:

```text
Playwright/
│
├── playwright/
│   └── .auth/
│       └── user.json
│
├── tests/
│
└── playwright.config.ts
```

Add the following to `.gitignore`:

```gitignore
playwright/.auth/
```

**Expected Understanding:** We should be able to reuse authentication state across tests without repeatedly logging in.

---

## 2.6 File Download Testing

**Objective:** Learn how to download files and verify their storage location.

### Activities

- Open a webpage containing a download link.
- Trigger a download using Playwright.
- Wait for the download event.
- Get the suggested filename.
- Save the file using `download.saveAs()`.
- Store the downloaded file inside a custom `downloads` folder.
- Open the downloaded file and verify it.

### Things to Verify

- How `page.waitForEvent('download')` works.
- How `download.suggestedFilename()` works.
- How `download.saveAs()` works.
- Where downloaded files are stored.
- How to verify downloaded files.

**Expected Understanding:** We should be able to automate file downloads and verify the downloaded files.

---

## 2.7 Configuration and Output Directory

**Objective:** Understand how Playwright manages generated test artifacts.

### Activities

- Configure `outputDir`.
- Run tests that generate screenshots, videos and traces.
- Locate the generated files.
- Understand how Playwright creates test-specific folders.
- Observe what happens when tests are executed again.
- Understand how the output directory is cleaned before a new test run.

Example:

```typescript
export default defineConfig({

    outputDir: './test-results',

});
```

### Things to Verify

- Purpose of `outputDir`.
- Default output directory.
- How to change the output directory.
- Difference between test artifacts and HTML reports.
- How generated files are organized.

**Expected Understanding:** We should be able to manage Playwright-generated files and understand their locations.

---

# 3. Future Project Folder Structure

During practical project development, we will organize our project approximately as follows:

```text
Playwright-Automation-Project/
│
├── tests/
│   ├── login.spec.ts
│   ├── screenshot.spec.ts
│   ├── video.spec.ts
│   ├── download.spec.ts
│   └── authentication.spec.ts
│
├── pages/
│
├── fixtures/
│
├── test-data/
│
├── screenshots/
│
├── downloads/
│
├── playwright/
│   └── .auth/
│       └── user.json
│
├── test-results/
│
├── playwright-report/
│
├── playwright.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
└── .gitignore
```

**Important Notes:**

- This is a planned project structure.
- `tests`, `pages`, `fixtures` and `test-data` will contain our project code and test data.
- `screenshots` and `downloads` are custom folders.
- `test-results` contains generated test artifacts.
- `playwright-report` contains the HTML report.
- `playwright/.auth` contains authentication state files.
- Generated files and sensitive authentication information should be excluded from GitHub where appropriate.

---

# 4. Final Practical Verification Checklist

We will complete the following activities during our automation project.

## Screenshots

- [ ] Capture a manual screenshot.
- [ ] Save it in the `screenshots` folder.
- [ ] Configure automatic screenshots.
- [ ] Intentionally fail a test.
- [ ] Locate the failure screenshot in `test-results`.
- [ ] Open and inspect the screenshot.

## Videos

- [ ] Configure video recording.
- [ ] Execute a test.
- [ ] Intentionally fail a test.
- [ ] Locate the `.webm` file.
- [ ] Play the video.
- [ ] Understand video retention options.

## Trace Viewer

- [ ] Configure trace recording.
- [ ] Execute a test with retry.
- [ ] Locate `trace.zip`.
- [ ] Open Trace Viewer.
- [ ] Inspect actions and failures.

## HTML Reports

- [ ] Configure HTML reporter.
- [ ] Execute multiple tests.
- [ ] Generate the report.
- [ ] Open the report in a browser.
- [ ] Inspect passed and failed tests.

## Authentication

- [ ] Perform login.
- [ ] Save authentication state.
- [ ] Generate the JSON state file.
- [ ] Reuse the saved state.
- [ ] Verify authenticated access.
- [ ] Exclude authentication files from GitHub.

## File Downloads

- [ ] Automate a file download.
- [ ] Save the downloaded file.
- [ ] Locate the downloaded file.
- [ ] Open and verify the file.

## Configuration

- [ ] Configure `outputDir`.
- [ ] Verify generated artifact locations.
- [ ] Understand automatic folder creation.
- [ ] Understand output directory cleanup.
- [ ] Prepare the final consolidated configuration.

---

# 5. When Will We Complete These Activities?

We will not perform all these practical exercises immediately.

Our learning sequence will be:

1. Complete Playwright Configuration.
2. Learn Browser, BrowserContext and Page.
3. Learn Locators and Selectors.
4. Learn Actions and Assertions.
5. Learn Handling Web Elements.
6. Learn Test Runner and Test Structure.
7. Start building a practical automation project.
8. Revisit Configuration and implement all relevant options.
9. Complete the practical verification checklist.

This approach will allow us to understand the concepts first and then apply them in a real automation project.

---

# 6. Final Goal

By the end of the practical project, we should be confident in:

- Writing Playwright configuration independently.
- Running automated tests.
- Capturing screenshots.
- Recording and watching test videos.
- Debugging failures using Trace Viewer.
- Generating and inspecting HTML reports.
- Managing authentication states.
- Downloading and verifying files.
- Understanding where generated files are stored.
- Organizing a professional Playwright automation project.

**Learning Principle:**

Do not just learn configuration properties. Learn how to implement them, execute them, observe their output and troubleshoot problems in a real project.
