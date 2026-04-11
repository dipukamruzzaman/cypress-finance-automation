// cypress/e2e/dashboard.cy.js
// Test Suite: Dashboard - Applitools Banking Demo

import LoginPage from "../../pages/LoginPage";
import DashboardPage from "../../pages/DashboardPage";

describe("Dashboard Tests", () => {

  beforeEach(() => {
    LoginPage.loginWith("admin", "admin");
  });

  it("should land on dashboard after successful login", () => {
    DashboardPage.verifyDashboardLoaded();
  });

  it("should display the account summary section", () => {
    DashboardPage.getAccountSection().should("be.visible");
  });

  it("should display user avatar confirming logged-in state", () => {
    DashboardPage.verifyUserIsLoggedIn();
  });

  it("should display the transactions table", () => {
    DashboardPage.getTransactionTable().should("be.visible");
  });

  it("should display transactions section header", () => {
    DashboardPage.getTransactionHeader()
      .should("be.visible")
      .and("not.be.empty");
  });

  it("should have correct page title on dashboard", () => {
    cy.title().should("include", "ACME");
  });

});