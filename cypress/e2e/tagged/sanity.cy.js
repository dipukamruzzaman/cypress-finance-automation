// cypress/e2e/tagged/sanity.cy.js
// SANITY TEST SUITE — Post-deployment basic checks
// Runs: after hotfix or deployment (~5 tests)

const API = "https://jsonplaceholder.typicode.com";

describe("@sanity - Post-Deployment Checks", () => {

  it("Users API is reachable and returning data", () => {
    cy.request("GET", `${API}/users`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.length).to.be.greaterThan(0);
    });
  });

  it("Transactions API is reachable and returning data", () => {
    cy.request("GET", `${API}/posts`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.length).to.be.greaterThan(0);
    });
  });

  it("Response time is within SLA limits", () => {
    cy.request("GET", `${API}/users`).then((response) => {
      expect(response.duration).to.be.lessThan(2000);
    });
  });

  it("Content-type header confirms JSON response", () => {
    cy.request("GET", `${API}/users`).then((response) => {
      expect(response.headers["content-type"]).to.include("application/json");
    });
  });

  it("Invalid resource returns 404 — error handling works", () => {
    cy.request({
      method: "GET",
      url: `${API}/posts/99999`,
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(404);
    });
  });

});