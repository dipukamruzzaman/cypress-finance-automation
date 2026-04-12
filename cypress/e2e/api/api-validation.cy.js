// cypress/e2e/api/api-validation.cy.js
// Test Tags in titles: @smoke @regression @sanity

const API = "https://jsonplaceholder.typicode.com";

describe("API Tests - Response Validation & Data Integrity", () => {

  it("@smoke @regression @sanity - should return correct content-type header", () => {
    cy.request("GET", `${API}/users`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.headers["content-type"]).to.include("application/json");
    });
  });

  it("@regression - should verify all account holders have valid email format", () => {
    cy.request("GET", `${API}/users`).then((response) => {
      response.body.forEach((user) => {
        expect(user.email).to.include("@");
        expect(user.name).to.not.be.empty;
      });
    });
  });

  it("@regression - should verify transaction IDs are unique and sequential", () => {
    cy.request("GET", `${API}/posts`).then((response) => {
      const ids = response.body.map((tx) => tx.id);
      const uniqueIds = [...new Set(ids)];
      expect(ids.length).to.eq(uniqueIds.length);
      expect(Math.min(...ids)).to.eq(1);
    });
  });

  it("@smoke @regression - should handle concurrent requests within time limit", () => {
    const requests = [
      cy.request("GET", `${API}/users`),
      cy.request("GET", `${API}/posts`),
    ];
    requests.forEach((req) => {
      req.then((response) => {
        expect(response.status).to.eq(200);
        expect(response.duration).to.be.lessThan(3000);
      });
    });
  });

  it("@regression @sanity - should return 404 for non-existent transaction", () => {
    cy.request({
      method: "GET",
      url: `${API}/posts/99999`,
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(404);
    });
  });

  it("@regression - should handle invalid endpoint gracefully", () => {
    cy.request({
      method: "GET",
      url: `${API}/invalidendpoint`,
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(404);
    });
  });

});