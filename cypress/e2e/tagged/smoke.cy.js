// cypress/e2e/tagged/smoke.cy.js
// SMOKE TEST SUITE — Critical path only
// Runs: fast pre-release validation (~7 tests)

const API = "https://jsonplaceholder.typicode.com";

describe("@smoke - Critical Path Tests", () => {

  it("API health check — account holders endpoint returns 200", () => {
    cy.request("GET", `${API}/users`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.be.an("array");
      expect(response.body.length).to.be.greaterThan(0);
    });
  });

  it("API health check — single account holder retrieval", () => {
    cy.request("GET", `${API}/users/1`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property("id", 1);
      expect(response.body).to.have.property("email");
    });
  });

  it("API health check — response time under 2 seconds", () => {
    cy.request("GET", `${API}/users`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.duration).to.be.lessThan(2000);
    });
  });

  it("API health check — transactions endpoint returns 200", () => {
    cy.request("GET", `${API}/posts`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.be.an("array");
    });
  });

  it("API health check — create transaction returns 201", () => {
    cy.fixture("transactions").then((data) => {
      cy.request("POST", `${API}/posts`, data.newTransaction).then((response) => {
        expect(response.status).to.eq(201);
        expect(response.body).to.have.property("id");
      });
    });
  });

  it("API health check — content-type header is JSON", () => {
    cy.request("GET", `${API}/users`).then((response) => {
      expect(response.headers["content-type"]).to.include("application/json");
    });
  });

  it("API health check — concurrent requests complete successfully", () => {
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

});