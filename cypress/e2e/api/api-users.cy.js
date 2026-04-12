// cypress/e2e/api/api-users.cy.js
// Test Tags in titles: @smoke @regression @sanity

const API = "https://jsonplaceholder.typicode.com";

describe("API Tests - Account Holders", () => {

  it("@smoke @regression @sanity - should return all account holders with status 200", () => {
    cy.request("GET", `${API}/users`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.be.an("array");
      expect(response.body.length).to.be.greaterThan(0);
    });
  });

  it("@regression - should return 10 account holders in total", () => {
    cy.request("GET", `${API}/users`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.length(10);
    });
  });

  it("@smoke @regression - should return a single account holder by ID", () => {
    cy.request("GET", `${API}/users/1`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property("id", 1);
      expect(response.body).to.have.property("name");
      expect(response.body).to.have.property("email");
    });
  });

  it("@regression - should validate account holder data schema", () => {
    cy.request("GET", `${API}/users/1`).then((response) => {
      const user = response.body;
      expect(user).to.have.all.keys(
        "id", "name", "username", "email",
        "address", "phone", "website", "company"
      );
      expect(user.id).to.be.a("number");
      expect(user.email).to.include("@");
    });
  });

  it("@smoke @regression @sanity - should respond within acceptable time limit", () => {
    cy.request("GET", `${API}/users`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.duration).to.be.lessThan(2000);
    });
  });

  it("@regression - should return 404 for a non-existent account holder", () => {
    cy.request({
      method: "GET",
      url: `${API}/users/9999`,
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(404);
    });
  });

});