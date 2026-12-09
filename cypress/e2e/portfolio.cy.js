// A4 Part I - E2E testing with Cypress (based on the E2E Testing doc: Tests 1-3)

// A4: when Cypress moves between pages quickly, the app cancels unfinished requests
// (abortController.abort() in the pages). That is normal, so Cypress should not fail the test.
Cypress.on("uncaught:exception", function (err) {
  if (err.name === "AbortError" || err.message.includes("aborted")) {
    return false;
  }
});

describe("portfolio app - E2E specification", function () {

  // Test 1 - protected route (like the /profile-sg test in the doc)
  it("cannot open /messages without being signed in", function () {
    cy.visit("/messages")
      .url().should("include", "/signin");
  });

  // Test 2 - wrong login is rejected (like the invalid GitHub user test)
  it("rejects a sign in with a wrong email and password", function () {
    cy.visit("/signin");
    cy.get("#email").type("wrong@test.com");
    cy.get("#password").type("wrongpassword");
    cy.contains("Submit").click();
    cy.contains("User not found");
    cy.url().should("include", "/signin");
  });

  // Test 3 - admin signs in, sees the admin-only Messages link, then signs out
  // (like the valid GitHub user + logout test).
  // The login is read from cypress.env.json, which is in .gitignore so it never goes to GitHub
  it("signs in as Admin and signs out", function () {
    cy.readFile("cypress.env.json").then(function (login) {
      cy.visit("/signin");
      cy.get("#email").type(login.ADMIN_EMAIL);
      cy.get("#password").type(login.ADMIN_PASSWORD);
      cy.contains("Submit").click();
      cy.get("nav").contains("Messages");
      cy.contains("Sign Out").click();
      cy.contains("Sign In");
    });
  });

  // Test 4 - visitor can move through every main page
  it("navigates through the main pages", function () {
    cy.visit("/");
    cy.contains("Welcome to my portfolio");

    cy.get("nav").contains("About").click();
    cy.url().should("include", "/about");
    cy.contains("Jason Mariano");

    cy.get("nav").contains("Education").click();
    cy.url().should("include", "/education");
    cy.contains("Educational Qualifications");

    cy.get("nav").contains("Project").click();
    cy.url().should("include", "/project");

    cy.get("nav").contains("Contact").click();
    cy.url().should("include", "/contact");
  });
});