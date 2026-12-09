describe("portfolio-recording", () => {
  it("tests portfolio-recording", () => {
    cy.viewport(885, 812);
    cy.visit("https://comp229-assignment4-srkw.onrender.com/");
    cy.get("section > div").click();
    cy.get("nav > a:nth-of-type(2)").click();
    cy.get("#root > div > div a:nth-of-type(3)").click();
    cy.get("a:nth-of-type(4)").click();
    cy.get("a:nth-of-type(5)").click();
    cy.get("a:nth-of-type(6)").click();
    cy.get("a:nth-of-type(7)").click();
  });
});
//# recorderSourceMap=BCBDBEBFBGBHBIBJBKB
