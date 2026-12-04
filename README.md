# Learning Playwright 4x

Beginner examples for learning Playwright with TypeScript. Lessons are grouped in numbered folders under `tests`.

## Requirements and setup

- Node.js and npm

Install the project dependencies and Chromium browser from the repository root:

```powershell
npm install
npx.cmd playwright install chromium
```

## Running tests

Run tests using the configured Chromium project:

```powershell
npx.cmd playwright test --project=chromium
```

Run one test file headed:

```powershell
npx.cmd playwright test 10_TC_Navigation.spec.ts --headed --project=chromium
```

List tests Playwright discovers:

```powershell
npx.cmd playwright test --list --project=chromium
```

Run commands from the repository root. Playwright matches the file argument as a regular expression. On Windows, use a unique filename or forward slashes in a nested path rather than a backslash-separated path. Test files should use the `.spec.ts` or `.test.ts` naming convention.

## Lessons

| Folder | Example files | Topics |
| --- | --- | --- |
| `tests/01_Playwright_Basics/` | `01_example.spec.ts`, `02_multiple_context.ts`, `03_normal_PW.ts`, `04_new_pw.spec.ts` | Playwright Test assertions and accessible locators; launching browsers, contexts, and pages using the Playwright library; navigating to pages and reading titles. |
| `tests/02_Test_Annotations/` | `06_TTA_Annotations.spec.ts`, `07_TTA_Describe.spec.ts` | `skip`, `only`, `fail`, `slow`, and `fixme` annotations; grouping tests with `describe`. |
| `tests/03_Playwright_Codegen/` | `05_tta_cart_codegen.spec.ts` | A generated-style login flow using locators, form filling, and a visibility assertion. |
| `tests/04_Browser_context_Page/` | `08_BCP_example.spec.ts`, `09_TC_BrowserMode_Mobile.spec.ts` | Browser, context, and page lifecycle; custom viewport, locale, timezone, geolocation, and mobile context settings. |
| `tests/05_Locator_commands/` | `10_TC_Navigation.spec.ts` | Page navigation options including timeout, `waitUntil`, and referrer. |

The `02_multiple_context.ts`, `03_normal_PW.ts`, and `08_BCP_example.spec.ts` files are standalone Playwright library examples. They do not declare Playwright Test cases, so the test runner does not execute them as test files.

### Annotation example note

`06_TTA_Annotations.spec.ts` intentionally demonstrates `test.only`. While it is present, a normal test run may execute only that focused test. The project configuration also rejects `test.only` in CI via `forbidOnly`; remove or change it when you want the complete suite to run or pass CI.

## Copilot prompt

Use the `/create-pw` prompt in `.github/prompts/create-pw.prompt.md` to insert the basic Playwright test scaffold into the active test file. Supply a test title after the prompt to customize the title; if omitted, it uses `Verify the page loaded`. Workspace instructions also recognize “create” and “craete” as aliases for this specific scaffold request.

## Configuration and reports

`playwright.config.ts` uses `tests` as the test directory and currently configures Chromium. The GitHub Actions workflow runs the test suite and uploads the HTML report. Reports are written to `playwright-report/`; test output is written to `test-results/`.
