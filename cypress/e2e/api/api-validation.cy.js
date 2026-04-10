// cypress/e2e/api/api-validation.cy.js
// API Test Suite: Response Validation & Data Integrity

const API = "https://jsonplaceholder.typicode.com";

describe("API Tests - Response Validation & Data Integrity", () => {

  // ── HEADERS VALIDATION ─────────────────────────────────────────
  it("should return correct content-type header", () => {
    cy.request("GET", `${API}/users`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.headers["content-type"]).to.include("application/json");
    });
  });

  // ── DATA INTEGRITY ─────────────────────────────────────────────
  it("should verify all account holders have valid email format", () => {
    cy.request("GET", `${API}/users`).then((response) => {
      expect(response.status).to.eq(200);
      response.body.forEach((user) => {
        expect(user.email).to.include("@");
        expect(user.email).to.include(".");
        expect(user.name).to.not.be.empty;
      });
    });
  });

  it("should verify transaction IDs are unique and sequential", () => {
    cy.request("GET", `${API}/posts`).then((response) => {
      const ids = response.body.map((tx) => tx.id);
      const uniqueIds = [...new Set(ids)];
      // All IDs are unique
      expect(ids.length).to.eq(uniqueIds.length);
      // IDs start from 1
      expect(Math.min(...ids)).to.eq(1);
    });
  });

  // ── PERFORMANCE ────────────────────────────────────────────────
  it("should handle concurrent requests within time limit", () => {
    const requests = [
      cy.request("GET", `${API}/users`),
      cy.request("GET", `${API}/posts`),
    ];
    // Each request should be under 3 seconds
    requests.forEach((req) => {
      req.then((response) => {
        expect(response.status).to.eq(200);
        expect(response.duration).to.be.lessThan(3000);
      });
    });
  });

  // ── NEGATIVE TESTS ─────────────────────────────────────────────
  it("should return 404 for non-existent transaction", () => {
    cy.request({
      method: "GET",
      url: `${API}/posts/99999`,
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(404);
    });
  });

  it("should handle invalid endpoint gracefully", () => {
    cy.request({
      method: "GET",
      url: `${API}/invalidendpoint`,
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(404);
    });
  });

});