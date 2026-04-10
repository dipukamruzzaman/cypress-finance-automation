// cypress/support/commands.js
// Custom reusable Cypress commands

/**
 * Custom login command
 * Usage: cy.login("admin", "admin")
 * Reusable across all test files
 */
Cypress.Commands.add("login", (username = "admin", password = "admin") => {
  cy.visit("/");
  cy.get("#username").clear().type(username);
  cy.get("#password").clear().type(password);
  cy.get("#log-in").click();
  cy.url().should("include", "app.html");
});

/**
 * Custom command to verify dashboard is loaded
 * Usage: cy.verifyDashboard()
 */
Cypress.Commands.add("verifyDashboard", () => {
  cy.url().should("include", "app.html");
  cy.get(".element-search").should("be.visible");
});