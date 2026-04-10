// cypress/e2e/api/api-users.cy.js
// API Test Suite: Account Holders (Users)
// Uses JSONPlaceholder as a simulated financial data API

const API = "https://jsonplaceholder.typicode.com";

describe("API Tests - Account Holders", () => {

  // ── GET ALL USERS ──────────────────────────────────────────────
  it("should return all account holders with status 200", () => {
    cy.request("GET", `${API}/users`).then((response) => {
      // Verify status code
      expect(response.status).to.eq(200);
      // Verify response is an array
      expect(response.body).to.be.an("array");
      // Verify we have records
      expect(response.body.length).to.be.greaterThan(0);
    });
  });

  it("should return 10 account holders in total", () => {
    cy.request("GET", `${API}/users`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.length(10);
    });
  });

  // ── GET SINGLE USER ────────────────────────────────────────────
  it("should return a single account holder by ID", () => {
    cy.request("GET", `${API}/users/1`).then((response) => {
      expect(response.status).to.eq(200);
      // Verify required fields exist
      expect(response.body).to.have.property("id", 1);
      expect(response.body).to.have.property("name");
      expect(response.body).to.have.property("email");
      expect(response.body).to.have.property("phone");
    });
  });

  it("should validate account holder data schema", () => {
    cy.request("GET", `${API}/users/1`).then((response) => {
      const user = response.body;
      // Schema validation — all required fields present
      expect(user).to.have.all.keys(
        "id", "name", "username", "email",
        "address", "phone", "website", "company"
      );
      // Data type validation
      expect(user.id).to.be.a("number");
      expect(user.name).to.be.a("string");
      expect(user.email).to.be.a("string");
      // Email format validation
      expect(user.email).to.include("@");
    });
  });

  // ── RESPONSE TIME ──────────────────────────────────────────────
  it("should respond within acceptable time limit (2 seconds)", () => {
    cy.request("GET", `${API}/users`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.duration).to.be.lessThan(2000);
    });
  });

  // ── NEGATIVE TEST ──────────────────────────────────────────────
  it("should return 404 for a non-existent account holder", () => {
    cy.request({
      method: "GET",
      url: `${API}/users/9999`,
      failOnStatusCode: false  // Don't fail the test on 4xx
    }).then((response) => {
      expect(response.status).to.eq(404);
    });
  });

});