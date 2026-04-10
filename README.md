# Cypress Automation Framework
## Financial Services Demo App | Banking & API Testing

A professional end-to-end and API test automation framework built with Cypress 15
and JavaScript, targeting a banking demo application and financial data REST APIs.
Built to demonstrate QA automation skills for financial services environments.

---

## Tech Stack
- Cypress 15.13.1
- JavaScript (ES6)
- Page Object Model (POM)
- REST API Testing (cy.request)
- Mochawesome HTML Reports
- Node.js v24

---

## Project Structure

cypress/
  e2e/
    login.cy.js              # Login page UI tests (4 tests)
    dashboard.cy.js          # Dashboard UI tests (6 tests)
    api/
      api-users.cy.js        # Account holders API tests (6 tests)
      api-transactions.cy.js # Transaction CRUD API tests (7 tests)
      api-validation.cy.js   # Data integrity & validation (6 tests)
  pages/
    LoginPage.js             # Page Object - Login
    DashboardPage.js         # Page Object - Dashboard
  support/
    commands.js              # Custom Cypress commands
cypress.config.js            # Cypress configuration
package.json                 # npm scripts

---

## Test Coverage — 30 Tests Total

### UI Tests — Banking Demo App (10 tests)

#### Login Page (4 tests)
- Page loads with correct elements visible
- Form placeholder validation
- Successful login and dashboard redirect
- Empty credentials behaviour documented as known finding

#### Dashboard (6 tests)
- Dashboard loads after authentication
- Account summary section visible
- User avatar confirms logged-in state
- Transactions table displayed
- Transactions section header visible
- Page title validation

### API Tests — Financial Data REST API (19 tests)

#### Account Holders — GET (6 tests)
- Returns all account holders with status 200
- Returns correct total count (10 records)
- Returns single account holder by ID
- Schema validation — all required fields present with correct types
- Response time under 2 seconds
- Returns 404 for non-existent account holder

#### Transactions — Full CRUD (7 tests)
- GET all transactions (100 records)
- GET transactions filtered by account holder ID
- Schema validation on transaction object
- POST — create new transaction (status 201, ID assigned)
- PUT — update existing transaction (status 200)
- DELETE — remove transaction (status 200, empty response)
- Filter transactions by account holder

#### Data Integrity & Validation (6 tests)
- Content-type header validation (application/json)
- Email format validation across all account holders
- Transaction ID uniqueness and sequential integrity
- Concurrent request performance (under 3 seconds)
- 404 handling for non-existent transaction
- 404 handling for invalid endpoint

---

## Known Findings
- Demo app does not enforce credential validation
- Empty credentials still redirect to dashboard (documented behaviour)
- UI tests run in headed Chrome mode (demo site blocks headless browsers)

---

## How to Run

### Install dependencies
npm install

### Open Cypress interactive mode (UI + API)
npm run test:open

### Run UI tests (headed Chrome)
npm run test:ui

### Run API tests headlessly with report
npm run test:api

### Generate Mochawesome HTML report
npm run test:report

Reports saved to cypress/reports/

---

## Author
Md Kamruzzaman
QA Automation Engineer
Portfolio: https://mk-qa-engineer.netlify.app
GitHub:    https://github.com/dipukamruzzaman