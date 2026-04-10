// cypress/pages/LoginPage.js
// Page Object Model for the Login Page

class LoginPage {

  // --- Selectors ---
  getUsernameField()  { return cy.get("#username"); }
  getPasswordField()  { return cy.get("#password"); }
  getLoginButton()    { return cy.get("#log-in"); }
  getPageTitle()      { return cy.title(); }

  // --- Actions ---
  visit() {
    cy.visit("/");
  }

  enterUsername(username) {
    this.getUsernameField().clear().type(username);
  }

  enterPassword(password) {
    this.getPasswordField().clear().type(password);
  }

  clickLogin() {
    this.getLoginButton().click();
  }

  // --- Full login action ---
  loginWith(username, password) {
    this.visit();
    this.enterUsername(username);
    this.enterPassword(password);
    this.clickLogin();
  }

}

export default new LoginPage();