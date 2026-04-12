// cypress/e2e/api/api-transactions.cy.js
// Test Tags in titles: @smoke @regression @sanity

const API = "https://jsonplaceholder.typicode.com";

describe("API Tests - Financial Transactions", () => {

  before(() => {
    cy.fixture("transactions").then((data) => {
      Cypress.env("transactionData", data);
    });
  });

  it("@smoke @regression @sanity - should retrieve all transactions with status 200", () => {
    cy.request("GET", `${API}/posts`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.be.an("array");
      expect(response.body.length).to.eq(100);
    });
  });

  it("@regression - should retrieve transactions for a specific account holder", () => {
    cy.request("GET", `${API}/posts?userId=1`).then((response) => {
      expect(response.status).to.eq(200);
      response.body.forEach((transaction) => {
        expect(transaction.userId).to.eq(1);
      });
    });
  });

  it("@regression - should validate transaction data schema", () => {
    cy.request("GET", `${API}/posts/1`).then((response) => {
      const transaction = response.body;
      expect(response.status).to.eq(200);
      expect(transaction).to.have.all.keys("userId", "id", "title", "body");
      expect(transaction.id).to.be.a("number");
      expect(transaction.title).to.be.a("string").and.not.be.empty;
    });
  });

  it("@smoke @regression - should create a new transaction successfully", () => {
    cy.fixture("transactions").then((data) => {
      cy.request("POST", `${API}/posts`, data.newTransaction).then((response) => {
        expect(response.status).to.eq(201);
        expect(response.body.title).to.eq(data.newTransaction.title);
        expect(response.body).to.have.property("id");
      });
    });
  });

  it("@regression - should update a transaction successfully", () => {
    cy.fixture("transactions").then((data) => {
      cy.request("PUT", `${API}/posts/1`, data.updatedTransaction).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.title).to.eq(data.updatedTransaction.title);
      });
    });
  });

  it("@regression - should delete a transaction successfully", () => {
    cy.request("DELETE", `${API}/posts/1`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.deep.eq({});
    });
  });

  it("@regression - should filter transactions by account holder ID", () => {
    cy.request("GET", `${API}/posts?userId=2`).then((response) => {
      expect(response.status).to.eq(200);
      response.body.forEach((tx) => {
        expect(tx.userId).to.eq(2);
      });
    });
  });

});