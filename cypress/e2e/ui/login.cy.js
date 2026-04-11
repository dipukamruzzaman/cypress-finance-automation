// cypress/e2e/ui/login.cy.js
// Login Tests using Page Object Model + Fixtures

import LoginPage from "../../pages/LoginPage";
import DashboardPage from "../../pages/DashboardPage";

describe("Login Page Tests", () => {

  let users;

  before(() => {
    cy.fixture("users").then((data) => {
      users = data;
    });
  });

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

  it("should login successfully with valid credentials", () => {
    LoginPage.loginWith(
      users.validUser.username,
      users.validUser.password
    );
    DashboardPage.verifyDashboardLoaded();
  });

  it("should navigate to dashboard even with empty credentials", () => {
    // Known finding: demo app does not enforce credential validation
    LoginPage.clickLogin();
    cy.url().should("include", "app.html");
  });

});