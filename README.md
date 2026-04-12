# FinanceQA Pro — Cypress Automation Framework
## Financial Services | API Testing | CI/CD | Docker | Parallel Execution

A production-grade end-to-end test automation framework built with Cypress 15
and JavaScript, targeting financial services APIs with full CI/CD integration.

---

## 🏆 Project Highlights
- 31 automated tests (19 API regression + 7 smoke + 5 sanity)
- Page Object Model architecture
- REST API testing — GET, POST, PUT, DELETE, schema validation
- Dual CI/CD — GitHub Actions (cloud) + Jenkins (enterprise)
- Parallel execution — 3 containers running simultaneously in CI
- Test tagging — smoke / regression / sanity suites
- Docker containerization — run anywhere with one command
- Mochawesome HTML reports with artifact storage

---

## Tech Stack
- Cypress 15.13.1
- JavaScript (ES6)
- Page Object Model (POM)
- Docker (cypress/base:22.12.0)
- GitHub Actions (matrix parallel strategy)
- Jenkins (pipeline-as-code, Jenkinsfile)
- Mochawesome HTML Reports
- Node.js v22

---

## Project Structure

cypress/
  e2e/
    ui/
      login.cy.js              # Login UI tests (4 tests)
      dashboard.cy.js          # Dashboard UI tests (6 tests)
    api/
      api-users.cy.js          # Account holders API (6 tests)
      api-transactions.cy.js   # Transaction CRUD (7 tests)
      api-validation.cy.js     # Data integrity (6 tests)
    tagged/
      smoke.cy.js              # Smoke suite (7 tests)
      sanity.cy.js             # Sanity suite (5 tests)
  pages/
    LoginPage.js               # Page Object - Login
    DashboardPage.js           # Page Object - Dashboard
  fixtures/
    users.json                 # Test data - users
    transactions.json          # Test data - transactions
  support/
    commands.js                # Custom Cypress commands
    e2e.js                     # Global support config
.github/
  workflows/
    ci.yml                     # GitHub Actions pipeline
jenkins/
  Jenkinsfile                  # Jenkins pipeline
Dockerfile                     # Docker container config
cypress.config.js              # Cypress configuration
package.json                   # npm scripts

---

## Test Suites

| Suite | Command | Tests | Purpose |
|-------|---------|-------|---------|
| Smoke | npm run test:smoke | 7 | Pre-release critical path |
| Sanity | npm run test:sanity | 5 | Post-deployment checks |
| Regression | npm run test:regression | 19 | Full coverage |
| API | npm run test:api | 19 | All API tests |

---

## CI/CD Pipeline

### GitHub Actions (Cloud)
- Auto-triggers on every push to main
- Stage 1: Smoke tests (fast gate)
- Stage 2: Parallel regression (3 containers simultaneously)
- Stage 3: Sanity verification
- Stage 4: Pipeline summary
- Stores HTML reports as downloadable artifacts

### Jenkins (Enterprise)
- Pipeline-as-code via Jenkinsfile
- 4 stages: Checkout → Install → Test → Publish
- HTML report published in Jenkins dashboard

---

## Docker

### Build image
docker build -t financeqa-pro .

### Run full regression
docker run --rm financeqa-pro

### Run smoke tests
docker run --rm financeqa-pro npm run test:smoke

### Run sanity tests
docker run --rm financeqa-pro npm run test:sanity

---

## How to Run Locally

### Install dependencies
npm install

### Open Cypress interactive mode
npm run test:open

### Run API tests
npm run test:api

### Run smoke tests only
npm run test:smoke

### Run sanity tests only
npm run test:sanity

### Run full regression
npm run test:regression

---

## API Test Coverage

### Account Holders (6 tests)
- GET all users — status 200, array response
- GET count — exactly 10 records
- GET single — by ID, schema validation
- Schema validation — all required fields, correct types
- Performance — response under 2 seconds
- Negative — 404 for non-existent user

### Transactions CRUD (7 tests)
- GET all — 100 records
- GET filtered — by account holder ID
- Schema validation — required fields and types
- POST — create with fixture data, 201 response
- PUT — update with fixture data, 200 response
- DELETE — remove record, empty response body
- Filter — query parameter validation

### Data Integrity (6 tests)
- Content-type header — application/json
- Email format — all users have valid emails
- ID uniqueness — no duplicate transaction IDs
- Concurrent requests — performance under 3 seconds
- 404 handling — non-existent resource
- Invalid endpoint — graceful error handling

---

## Known Findings
- Demo banking app does not enforce credential validation
- Empty credentials still redirect to dashboard (documented)
- UI tests run headed (demo site blocks headless mode)

---

## Author
Md Kamruzzaman
Senior QA Automation Engineer
Portfolio: https://mk-qa-engineer.netlify.app
GitHub:    https://github.com/dipukamruzzaman