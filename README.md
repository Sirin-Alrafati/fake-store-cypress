# QA Automation Assignment — Fake Store API (Cypress)

API test automation project for the **Fake Store API**:
https://fakestoreapi.com

This project demonstrates:
- ✅ Positive / Negative / Edge test coverage
- ✅ Clean reusable automation framework (API client + service layer)
- ✅ Logging
- ✅ Assertion helpers
- ✅ Schema validation (Product + Cart using AJV)
- ✅ HTML reporting
- ✅ CI using GitHub Actions

---

## Tech Stack
- Node.js + npm
- Cypress (API testing via `cy.request`)
- AJV (JSON Schema validation)
- cypress-mochawesome-reporter (HTML report)
- GitHub Actions (CI)

---

## Prerequisites
- Node.js (v18+ recommended; v20 works)
- npm (comes with Node.js)
- Git (recommended)

---

## Install / Setup

### 1) Clone the repo
```bash
git clone https://github.com/Sirin-Alrafati/fake-store-cypress.git
cd fake-store-cypress
2) Install dependencies
npm install
Environment Configuration

Create a .env file in the project root (same folder as package.json):

API_BASE_URL=https://fakestoreapi.com
REQUEST_TIMEOUT_MS=15000

Note: In CI (GitHub Actions), these values are set directly in the workflow file.

How to Run Tests
Open Cypress UI (interactive)
npm run cy:open
Run all tests (headless)
npm test
Run all tests (headless — same as npm test)
npm run cy:run
Run tests and generate report (currently same command as npm test)
npm run test:report
Run a single spec file (example)
npx cypress run --spec "cypress/e2e/api/products.cy.js"
Reporting (HTML Report)
Generate report

The HTML report is generated automatically when you run:

npm test
View report

After the run finishes, open the report output folder in your project:

reports/html/

Then open the generated .html file in your browser.

Logging

Execution logs are written to:

logs/automation.log

(Logs include request/response lines to help debugging.)

Test Coverage
Products

/products (list)

/products/{id}

/products/categories

/products/category/{category}

Sorting / limit / filters

Edge cases (invalid IDs, invalid query values)

Carts

/carts (list)

/carts/{id}

/carts/user/{userId}

Date range queries

Sorting / limit

Edge cases

Auth

/auth/login returns a token (valid credentials)

Negative cases (missing username/password, wrong password, empty body)

Schema Validation

Schema validation is implemented using AJV for:

Product schema (cypress/fixtures/schemas/product.schema.json)

Cart schema (cypress/fixtures/schemas/cart.schema.json)

Project Structure (important folders)

cypress/e2e/api/ → test files (*.cy.js)

cypress/support/services/ → reusable API service layer (Products/Carts/Auth)

cypress/support/services/apiClient.js → reusable request client (base URL, logging, timeout)

cypress/support/utils/ → assertion helpers + schema validator

cypress/fixtures/schemas/ → JSON schemas (Product + Cart)

reports/ → HTML report output

logs/ → automation logs

CI (GitHub Actions)

CI runs automatically on:

every push

every pull request

Workflow file:

.github/workflows/api-tests.yml

CI pipeline does:

npm ci

npm test

Uploads artifacts (reports + logs)

Where to see CI results

GitHub repo → Actions tab

Download CI reports/logs

Open a workflow run → Artifacts → download api-test-artifacts

Notes / Troubleshooting
If npm ci fails in CI

Make sure package-lock.json exists and is committed:

npm install
git add package-lock.json
git commit -m "Add lockfile"
git push
If Cypress UI doesn’t open

Use the headless run instead:

npm test

### How to edit your README (quick)
1. In VS Code, open `README.md`
2. Press **Ctrl + A** → paste everything above
3. Press **Ctrl + S**
4. Push it:
```bash
git add README.md
git commit -m "Update README"
git push