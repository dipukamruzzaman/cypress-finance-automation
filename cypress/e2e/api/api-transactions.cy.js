// cypress/e2e/api/api-transactions.cy.js
// API Test Suite: Transactions (Posts)
// Simulates financial transaction CRUD operations

const API = "https://jsonplaceholder.typicode.com";

describe("API Tests - Financial Transactions", () => {

  // ── GET TRANSACTIONS ───────────────────────────────────────────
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
      expect(response.body).to.be.an("array");
      // All transactions belong to account holder 1
      response.body.forEach((transaction) => {
        expect(transaction.userId).to.eq(1);
      });
    });
  });

  it("should validate transaction data schema", () => {
    cy.request("GET", `${API}/posts/1`).then((response) => {
      const transaction = response.body;
      expect(response.status).to.eq(200);
      // All required fields present
      expect(transaction).to.have.all.keys("userId", "id", "title", "body");
      // Data types correct
      expect(transaction.id).to.be.a("number");
      expect(transaction.userId).to.be.a("number");
      expect(transaction.title).to.be.a("string").and.not.be.empty;
    });
  });

  // ── CREATE TRANSACTION (POST) ──────────────────────────────────
  it("should create a new transaction successfully", () => {
    const newTransaction = {
      userId: 1,
      title: "Wire Transfer - Account #4521",
      body: "Outbound wire transfer of $5,000 to external account"
    };

    cy.request("POST", `${API}/posts`, newTransaction).then((response) => {
      // 201 Created
      expect(response.status).to.eq(201);
      // Response contains our data
      expect(response.body.title).to.eq(newTransaction.title);
      expect(response.body.userId).to.eq(newTransaction.userId);
      // New record gets an ID assigned
      expect(response.body).to.have.property("id");
      expect(response.body.id).to.be.a("number");
    });
  });

  // ── UPDATE TRANSACTION (PUT) ───────────────────────────────────
  it("should update an existing transaction successfully", () => {
    const updatedTransaction = {
      id: 1,
      userId: 1,
      title: "Wire Transfer - AMENDED",
      body: "Amendment: corrected amount to $4,500"
    };

    cy.request("PUT", `${API}/posts/1`, updatedTransaction).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.title).to.eq(updatedTransaction.title);
      expect(response.body.id).to.eq(1);
    });
  });

  // ── DELETE TRANSACTION ─────────────────────────────────────────
  it("should delete a transaction successfully", () => {
    cy.request("DELETE", `${API}/posts/1`).then((response) => {
      // 200 OK on successful delete
      expect(response.status).to.eq(200);
      // Response body is empty object
      expect(response.body).to.deep.eq({});
    });
  });

  // ── FILTER & QUERY ─────────────────────────────────────────────
  it("should filter transactions by account holder ID", () => {
    cy.request("GET", `${API}/posts?userId=2`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.length).to.be.greaterThan(0);
      // Verify filter worked — all belong to user 2
      response.body.forEach((tx) => {
        expect(tx.userId).to.eq(2);
      });
    });
  });

});