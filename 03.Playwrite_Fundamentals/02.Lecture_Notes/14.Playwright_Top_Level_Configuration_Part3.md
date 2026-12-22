
# Playwright Top-Level Configuration – Part 3

## 1. Introduction

In the previous lectures, we learned about the `use` configuration options in `playwright.config.ts`.

Now we will learn about **Top-Level Configuration**.

Top-Level Configuration controls how Playwright collects, executes, manages, and reports tests.

These options are written directly inside `defineConfig()` and not inside the `use` block.

### Configuration Categories

Playwright configuration can be understood through these categories:

1. **Top-Level Configuration** – Controls the overall test execution.
2. **use Configuration** – Controls browser and page-related settings.
3. **projects Configuration** – Runs tests with different configurations, such as different browsers.

In this lecture, we will focus only on Top-Level Configuration.

---

## 2. testDir

**Configuration Category:** Top-Level Configuration

The `testDir` option specifies the directory where Playwright should look for test files.

### Example

```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests'
});
```

### Explanation

- `testDir` specifies the test directory.
- `./tests` means the tests folder located in the current project directory.
- Playwright searches for test files inside this directory.

### Example Folder Structure

```text
PlaywrightProject/
│
├── tests/
│   ├── login.spec.ts
│   ├── home.spec.ts
│   └── products.spec.ts
│
├── playwright.config.ts
└── package.json
```

In this example, Playwright searches for test files inside the `tests` folder.

**Important:** `testDir` specifies where Playwright should search for test files. It does not specify which files are considered test files. That is controlled by `testMatch`.

---

## 3. testMatch

**Configuration Category:** Top-Level Configuration

The `testMatch` option specifies which files Playwright should recognize and execute as test files.

### Example

```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts'
});
```

### Explanation

- `testDir` tells Playwright where to search.
- `testMatch` tells Playwright which files to select.

In this example:

```typescript
testMatch: '**/*.spec.ts'
```

Playwright selects TypeScript files ending with `.spec.ts`, including files inside nested folders.

### Example Folder Structure

```text
tests/
│
├── login.spec.ts
├── home.spec.ts
│
└── products/
    ├── products.spec.ts
    └── cart.spec.ts
```

All matching `.spec.ts` files can be selected.

### Default Behaviour

By default, Playwright recognizes files with names ending in:

- `.spec.ts`
- `.test.ts`
- `.spec.js`
- `.test.js`

It also supports other JavaScript and TypeScript module extensions.

**Remember:**

- `testDir` = Where to search.
- `testMatch` = Which files to select.

---

## 4. timeout

**Configuration Category:** Top-Level Configuration

The `timeout` option specifies the maximum time allowed for an individual test to complete.

The default test timeout is **30 seconds (30,000 milliseconds)**.

### Example

```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  timeout: 60000
});
```

### Explanation

```typescript
timeout: 60000
```

This means each test is allowed a maximum of 60 seconds to complete.

If a test does not complete within the configured time, Playwright marks it as failed due to timeout.

### Important Points

- The value is specified in milliseconds.
- Default value is 30,000 milliseconds.
- This timeout applies to an individual test.
- It includes the test function, its fixtures, and `beforeEach` hooks.

### Difference Between timeout and actionTimeout

These two options belong to different configuration categories.

| Option | Category | Purpose |
|---|---|---|
| `timeout` | Top-Level Configuration | Maximum time for an individual test |
| `actionTimeout` | `use` Configuration | Maximum time for an individual action such as click or fill |

For example, a test may have 60 seconds available, while an individual click action may have a shorter timeout.

---

## 5. expect

**Configuration Category:** Top-Level Configuration

The `expect` option configures the timeout for Playwright assertions.

Assertions are used to verify whether an expected condition is satisfied.

For example:

```typescript
await expect(page).toHaveTitle('Automation Exercise');
```

Playwright waits for the expected condition to become true.

### Example Configuration

```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  expect: {
    timeout: 10000
  }
});
```

### Explanation

```typescript
expect: {
  timeout: 10000
}
```

This means Playwright waits up to 10 seconds for an assertion to pass.

If the expected condition is not satisfied within that time, the assertion fails.

### Difference Between Test Timeout and Expect Timeout

| Option | Purpose |
|---|---|
| `timeout` | Maximum time allowed for the entire test |
| `expect.timeout` | Maximum time an auto-retrying assertion waits for its condition |

### Example

```typescript
import { test, expect } from '@playwright/test';

test('Verify page title', async ({ page }) => {

  await page.goto('/');

  await expect(page).toHaveTitle('Automation Exercise');

});
```

Here:

1. Playwright opens the website.
2. It checks the page title.
3. The assertion waits according to the configured `expect.timeout`.
4. The entire test is also subject to the overall test timeout.

---

## 6. retries

**Configuration Category:** Top-Level Configuration

The `retries` option specifies how many additional attempts Playwright should make when a test fails.

### Example

```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  retries: 2
});
```

### Explanation

```typescript
retries: 2
```

This means Playwright can retry a failed test up to two additional times.

For example:

- First attempt: Test fails.
- Retry 1: Test runs again.
- Retry 2: Test runs again if it still fails.

Therefore, a test can run up to three times in total: one initial attempt and two retries.

### Why Are Retries Useful?

Sometimes tests fail because of temporary issues, such as:

- Network delays.
- Temporary server problems.
- Unstable test environments.

Retries can help identify tests that fail intermittently.

**Important:** Retries should not be used to hide genuine application bugs or incorrect test logic.

---

## 7. reporter

**Configuration Category:** Top-Level Configuration

The `reporter` option specifies how Playwright displays and generates test execution results.

Playwright supports different reporters.

Some commonly used reporters are:

| Reporter | Purpose |
|---|---|
| `list` | Displays test execution details in the terminal |
| `line` | Displays test progress in a compact format |
| `dot` | Displays test results using dots |
| `html` | Generates an HTML test report |
| `json` | Generates test results in JSON format |

### Example 1: List Reporter

```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  reporter: 'list'
});
```

This displays test execution details in the terminal.

### Example 2: HTML Reporter

```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  reporter: 'html'
});
```

This generates an HTML report after test execution.

### Opening the HTML Report

Run the following command in the terminal:

```powershell
npx.cmd playwright show-report
```

The HTML report opens in a browser.

### Important Difference

- `reporter` controls how test results are presented.
- `outputDir` controls where test execution artifacts are stored.

The HTML report and the test artifacts are separate outputs.

We will implement and inspect HTML reports in our future practical project.

---

## 8. workers

**Configuration Category:** Top-Level Configuration

The `workers` option specifies the maximum number of worker processes Playwright can use to execute tests in parallel.

### Example

```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  workers: 2
});
```

### Explanation

```typescript
workers: 2
```

This allows Playwright to use up to two worker processes for test execution.

Each worker can execute tests independently.

### Example

Suppose we have four test files:

```text
tests/
│
├── login.spec.ts
├── home.spec.ts
├── products.spec.ts
└── cart.spec.ts
```

With two workers, Playwright can execute tests from different files concurrently.

The exact scheduling depends on the test suite and Playwright's test runner.

### Why Are Workers Useful?

- They can reduce overall execution time.
- They allow multiple tests to run concurrently.
- They help use available system resources efficiently.

### Important Points

- More workers do not always mean faster execution.
- Too many workers can consume more CPU and memory.
- Tests that depend on shared data may require careful handling.

For learning and debugging, using one worker can make execution easier to follow.

```typescript
workers: 1
```

---

## 9. fullyParallel

**Configuration Category:** Top-Level Configuration

The `fullyParallel` option controls whether tests inside individual test files can also run in parallel.

### Default Behaviour

By default, Playwright runs test files in parallel, but tests within the same file normally run in order.

### Example

```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  fullyParallel: true
});
```

### Explanation

```typescript
fullyParallel: true
```

This enables parallel execution of tests across files and within individual files.

### Example

Suppose we have:

```typescript
import { test } from '@playwright/test';

test('Test 1', async ({ page }) => {
  await page.goto('/');
});

test('Test 2', async ({ page }) => {
  await page.goto('/products');
});

test('Test 3', async ({ page }) => {
  await page.goto('/login');
});
```

With `fullyParallel: true`, these independent tests can run in parallel.

### Difference Between workers and fullyParallel

| Option | Purpose |
|---|---|
| `workers` | Controls the maximum number of parallel worker processes |
| `fullyParallel` | Controls whether tests within the same file can also run in parallel |

**Important:** Parallel execution is suitable when tests are independent. Tests that modify shared data or depend on execution order need additional care.

---

## 10. forbidOnly

**Configuration Category:** Top-Level Configuration

The `forbidOnly` option prevents accidentally running a test suite with focused tests left in the code.

During development, we sometimes use:

```typescript
test.only('Login test', async ({ page }) => {
  // Test code
});
```

The `.only` method tells Playwright to execute only the selected test or test group.

This is useful while debugging, but it can accidentally leave other tests unexecuted.

### Example

```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  forbidOnly: true
});
```

With this setting, Playwright reports an error if it finds a focused test such as `test.only` or `test.describe.only`.

### Why Is It Useful?

It helps prevent accidentally committing code that runs only a small part of the test suite.

---

## 11. outputDir – Quick Revision

**Configuration Category:** Top-Level Configuration

We have already covered `outputDir` in the previous configuration lecture.

It specifies the directory where Playwright stores test execution artifacts, such as:

- Screenshots.
- Videos.
- Traces.
- Other test output files.

### Example

```typescript
outputDir: 'test-results'
```

### Important Point

Playwright cleans this output directory at the beginning of a test run.

We will verify its behaviour during the practical configuration project.

---

## 12. Understanding the Complete Configuration Structure

Now let's understand how these options are placed inside `playwright.config.ts`.

### Example Configuration

```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({

  // TOP-LEVEL CONFIGURATION

  testDir: './tests',

  testMatch: '**/*.spec.ts',

  timeout: 60000,

  expect: {
    timeout: 10000
  },

  retries: 1,

  reporter: 'html',

  workers: 2,

  fullyParallel: false,

  forbidOnly: true,

  outputDir: './test-results',

  // USE CONFIGURATION

  use: {
    baseURL: 'https://automationexercise.com',
    browserName: 'chromium',
    headless: true
  }

});
```

### Understanding the Structure

The configuration has two main sections in this example:

**1. Top-Level Configuration**

These options control test collection, execution, timeouts, retries, reporting, and parallel execution.

Examples:

- `testDir`
- `testMatch`
- `timeout`
- `expect`
- `retries`
- `reporter`
- `workers`
- `fullyParallel`
- `forbidOnly`
- `outputDir`

**2. use Configuration**

These options control browser and page-related behaviour.

Examples:

- `baseURL`
- `browserName`
- `headless`

We have already studied the basic `use` options in the previous lectures.

**Note:** The values in this consolidated example are for learning the configuration structure. We will decide and verify the appropriate values during the practical project.

---

## 13. Important Commands

We can use the following commands from the project directory in Windows PowerShell.

### Run All Tests

```powershell
npx.cmd playwright test
```

### Run Tests with a Specific Reporter

```powershell
npx.cmd playwright test --reporter=list
```

### Run Tests with a Specific Number of Workers

```powershell
npx.cmd playwright test --workers=1
```

### Open HTML Report

```powershell
npx.cmd playwright show-report
```

### Important

Command-line options can override corresponding configuration values for that particular test run.

For example:

```powershell
npx.cmd playwright test --workers=1
```

This runs the tests using one worker, even if a different worker count is configured in the configuration file.

---

## 14. What We Have Learned

In this lecture, we covered the following Top-Level Configuration options:

| Option | Purpose |
|---|---|
| `testDir` | Specifies the test directory |
| `testMatch` | Selects test files using patterns |
| `timeout` | Sets the maximum duration of an individual test |
| `expect` | Configures assertion timeout |
| `retries` | Sets the number of retry attempts |
| `reporter` | Controls test result reporting |
| `workers` | Controls the maximum number of worker processes |
| `fullyParallel` | Enables parallel execution of tests within files |
| `forbidOnly` | Prevents accidental focused test execution |
| `outputDir` | Specifies the test artifacts directory |

---

## 15. What Is Next?

The next lecture will cover:

# Playwright Projects Configuration – Part 4

We will learn:

1. What is a Playwright project?
2. Why do we need projects?
3. How to configure multiple browsers.
4. How to run tests in Chromium, Firefox, and WebKit.
5. How to use `name` and `use` inside a project.
6. How to run a specific project.

After completing the `projects` configuration lecture, our conceptual coverage of the important `playwright.config.ts` options will be complete.

### Future Practical Implementation

We will not test every configuration option and every possible combination right now.

During the practical automation project, we will implement and verify:

- Test timeout and assertion timeout.
- Retries.
- Workers and parallel execution.
- HTML reports.
- Screenshots, videos, and traces.
- Authentication using `storageState`.
- Downloads and output directory management.
- Multiple browser projects.

This way, we will understand the concepts first and then apply them in a real project.

---

## Official Documentation

- [Playwright – Test Configuration](https://playwright.dev/docs/test-configuration)
- [Playwright – Test Timeouts](https://playwright.dev/docs/test-timeouts)
- [Playwright – Test Reporters](https://playwright.dev/docs/test-reporters)
- [Playwright – Parallelism and Sharding](https://playwright.dev/docs/test-parallel)
