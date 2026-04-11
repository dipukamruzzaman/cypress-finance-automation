// cypress/e2e/api/api-transactions.cy.js
// API Test Suite: Financial Transactions with Fixture Data

const API = "https://jsonplaceholder.typicode.com";

describe("API Tests - Financial Transactions", () => {

  let transactionData;

  before(() => {
    cy.fixture("transactions").then((data) => {
      transactionData = data;
    });
  });

  it("should retrieve all transactions with status 200", () => {
    cy.request("GET", `${API}/posts`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.be.an("array");
      expect(response.body.length).to.eq(100);
    });
  });

  it("should retrieve transactions for a specific account holder", () => {
    cy.request("GET", `${API}/posts?userId=1`).then((response) => {
      expect(response.status).to.eq(200);
      response.body.forEach((transaction) => {
        expect(transaction.userId).to.eq(1);
      });
    });
  });

  it("should validate transaction data schema", () => {
    cy.request("GET", `${API}/posts/1`).then((response) => {
      const transaction = response.body;
      expect(response.status).to.eq(200);
      expect(transaction).to.have.all.keys("userId", "id", "title", "body");
      expect(transaction.id).to.be.a("number");
      expect(transaction.title).to.be.a("string").and.not.be.empty;
    });
  });

  it("should create a new transaction using fixture data", () => {
    cy.fixture("transactions").then((data) => {
      cy.request("POST", `${API}/posts`, data.newTransaction).then((response) => {
        expect(response.status).to.eq(201);
        expect(response.body.title).to.eq(data.newTransaction.title);
        expect(response.body.userId).to.eq(data.newTransaction.userId);
        expect(response.body).to.have.property("id");
      });
    });
  });

  it("should update a transaction using fixture data", () => {
    cy.fixture("transactions").then((data) => {
      cy.request("PUT", `${API}/posts/1`, data.updatedTransaction).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.title).to.eq(data.updatedTransaction.title);
      });
    });
  });

  it("should delete a transaction successfully", () => {
    cy.request("DELETE", `${API}/posts/1`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.deep.eq({});
    });
  });

  it("should filter transactions by account holder ID", () => {
    cy.request("GET", `${API}/posts?userId=2`).then((response) => {
      expect(response.status).to.eq(200);
      response.body.forEach((tx) => {
        expect(tx.userId).to.eq(2);
      });
    });
  });

});