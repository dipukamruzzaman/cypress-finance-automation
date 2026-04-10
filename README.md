# Cypress Automation Framework
## Financial Services Demo App | Applitools Banking

A professional end-to-end test automation framework built with Cypress 15,
targeting a banking demo application. Built to demonstrate QA automation
skills for financial services environments.

---

## Tech Stack
- Cypress 15.13.1
- JavaScript (ES6)
- Page Object Model (POM)
- Mochawesome HTML Reports
- Node.js v24

---

## Project Structure
---

## Test Coverage

### Login Page Tests (4)
- Page loads successfully with correct elements
- Form placeholders validation
- Successful login and redirect to dashboard
- Empty credentials behaviour documented

### Dashboard Tests (6)
- Dashboard loads after login
- Account summary section visible
- User avatar confirms logged-in state
- Transactions table displayed
- Transactions section header visible
- Page title validation

### Known Findings
- Demo app does not enforce credential validation
- Empty credentials still redirect to dashboard (documented behaviour)

---

## How to Run

### Install dependencies
```bash
npm install
```

### Open Cypress interactive mode
```bash
npm run test:open
```

### Run all tests headlessly
```bash
npm run test
```

### Run with HTML report
```bash
npm run test:report
```

Reports are saved to `cypress/reports/`

---

## Author
Md Kamruzzaman
QA Automation Engineer
https://mk-qa-engineer.netlify.app

