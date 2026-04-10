// cypress/pages/DashboardPage.js
// Page Object Model for the Dashboard Page

class DashboardPage {

  // --- Selectors ---
  getAccountSection()   { return cy.get(".element-search"); }
  getTransactionTable() { return cy.get(".element-box-tp"); }
  getTransactionHeader(){ return cy.get(".element-header"); }
  getUserAvatar()       { return cy.get(".avatar-w"); }
  getAddButton()        { return cy.get(".btn-add"); } // will update

  // --- Assertions ---
  verifyDashboardLoaded() {
    cy.url().should("include", "app.html");
    this.getAccountSection().should("be.visible");
  }

  verifyUserIsLoggedIn() {
    this.getUserAvatar().should("be.visible");
  }

}

export default new DashboardPage();