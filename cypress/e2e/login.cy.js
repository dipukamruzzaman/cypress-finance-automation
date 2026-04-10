// cypress/e2e/login.cy.js
// Login Tests using Page Object Model

import LoginPage from "../pages/LoginPage";
import DashboardPage from "../pages/DashboardPage";

describe("Login Page Tests", () => {

  beforeEach(() => {
    LoginPage.visit();
  });

  it("should load the login page successfully", () => {
    LoginPage.getPageTitle().should("include", "ACME");
    LoginPage.getUsernameField().should("be.visible");
    LoginPage.getPasswordField().should("be.visible");
    LoginPage.getLoginButton().should("be.visible");
  });

  it("should show login form with correct placeholders", () => {
    LoginPage.getUsernameField()
      .should("have.attr", "placeholder", "Enter your username");
    LoginPage.getPasswordField()
      .should("have.attr", "placeholder", "Enter your password");
  });

  it("should login successfully and redirect to dashboard", () => {
    LoginPage.loginWith("admin", "admin");
    DashboardPage.verifyDashboardLoaded();
  });

  it("should navigate to dashboard even with empty credentials", () => {
    // Known finding: demo app does not enforce credential validation
    LoginPage.clickLogin();
    cy.url().should("include", "app.html");
  });

});