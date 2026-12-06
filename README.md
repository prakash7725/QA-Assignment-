# Playwright QA Test Suite

Beginner-friendly UI automation tests using Playwright and TypeScript for
https://automationintesting.online

## Test cases included

| Test ID | Test case |
|---|---|
| TC-01 | Verify landing page and navigation links |
| TC-04 | Verify mobile layout at 375 x 667 |
| TC-05 | Verify contact form fields and keyboard tab order |
| TC-07 | Verify validation when reservation fields are empty |
| TC-08 | Verify successful Contact form submission |

## Requirements

- Node.js (LTS version)
- Visual Studio Code
- Git
- A GitHub account

## Setup

```bash
npm install
npx playwright install
```

## Run tests

Run all tests:

```bash
npm test
```

Run with a visible browser:

```bash
npm run test:headed
```

Open the HTML report:

```bash
npm run report
```

## Important note

The test cases are based on the supplied `QA_Test_Suite.xlsx`.
Websites can change their labels and HTML structure. If a locator does not match,
open the site in a browser and update the locator in `tests/website.spec.ts`.
For TC-07, the Suite room card and reservation form must be available and not
blocked by existing bookings.

## Push this project to GitHub

Create an empty repository on GitHub. Then run these commands from this folder:

```bash
git init
git add .
git commit -m "Add five Playwright TypeScript test cases"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace `YOUR-USERNAME` and `YOUR-REPOSITORY` with your GitHub details.
